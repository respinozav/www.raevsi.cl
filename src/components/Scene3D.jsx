import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Escena 3D interactiva (WebGL / Three.js)
 * Núcleo de Ingeniería de Software e IA con parallax de cursor, coreografía por scroll y limpieza WebGL.
 */
export default function Scene3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      });
    } catch {
      canvas.style.display = "none";
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.5);

    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0x00f0ff, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x6366f1, 1.6);
    fillLight.position.set(-6, -4, 4);
    scene.add(fillLight);

    const corePointLight = new THREE.PointLight(0x0ea5e9, 2.4, 14);
    corePointLight.position.set(0, 0, 2.5);
    scene.add(corePointLight);

    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // 1. Icosaedro exterior en wireframe luminoso (#00F0FF)
    const outerGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.24
    });
    coreGroup.add(new THREE.Mesh(outerGeo, outerMat));

    const outerPointsMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.055,
      transparent: true,
      opacity: 0.75
    });
    coreGroup.add(new THREE.Points(outerGeo, outerPointsMat));

    // 2. Núcleo interno sólido facetado
    const innerGeo = new THREE.OctahedronGeometry(1.12, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.42,
      metalness: 0.78,
      roughness: 0.2,
      flatShading: true
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
    const innerEdgesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.55
    });
    innerCore.add(new THREE.LineSegments(innerEdgesGeo, innerEdgesMat));

    // 3. Anillos orbitales
    const ringsGroup = new THREE.Group();
    coreGroup.add(ringsGroup);

    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.012, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.28
      })
    );
    ring1.rotation.set(Math.PI / 2.6, Math.PI / 7, 0);
    ringsGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.01, 12, 96),
      new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.26
      })
    );
    ring2.rotation.set(-Math.PI / 3.2, Math.PI / 4, Math.PI / 6);
    ringsGroup.add(ring2);

    // 4. Nodos de partículas conectadas
    const particleCount = window.innerWidth < 768 ? 38 : 64;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleData = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      particleData.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.6
      });
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particlesMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.06,
      transparent: true,
      opacity: 0.85
    });
    coreGroup.add(new THREE.Points(particlesGeo, particlesMat));

    const maxConnections = particleCount * 4;
    const linePositions = new Float32Array(maxConnections * 6);
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    linesGeo.setDrawRange(0, 0);

    const linesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.16
    });
    coreGroup.add(new THREE.LineSegments(linesGeo, linesMat));

    const state = {
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      scrollProgress: 0,
      targetScrollProgress: 0
    };

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      state.targetScrollProgress = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll)
      );
    };

    const onPointerMove = (event) => {
      state.targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
      state.targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      updateScrollTarget();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    updateScrollTarget();

    const isDesktop = () => window.innerWidth >= 1080;
    coreGroup.position.set(isDesktop() ? 2.25 : 0, isDesktop() ? 0.1 : 1.15, 0);

    let animationFrameId = null;
    let isPaused = false;
    const clock = new THREE.Clock();

    const updateConnections = (time) => {
      const posAttr = particlesGeo.getAttribute("position");
      const arr = posAttr.array;

      for (let i = 0; i < particleCount; i++) {
        const p = particleData[i];
        const offset = prefersReducedMotion
          ? 0
          : Math.sin(time * p.speed + p.phase) * 0.14;
        arr[i * 3] = p.baseX + offset;
        arr[i * 3 + 1] =
          p.baseY +
          Math.cos(time * p.speed + p.phase) *
            (prefersReducedMotion ? 0 : 0.14);
        arr[i * 3 + 2] = p.baseZ;
      }
      posAttr.needsUpdate = true;

      const lineAttr = linesGeo.getAttribute("position");
      const lineArr = lineAttr.array;
      let vertexCount = 0;
      const thresholdSq = 1.95 * 1.95;

      for (let i = 0; i < particleCount; i++) {
        const ax = arr[i * 3];
        const ay = arr[i * 3 + 1];
        const az = arr[i * 3 + 2];

        for (let j = i + 1; j < particleCount; j++) {
          if (vertexCount >= maxConnections * 2) break;
          const dx = ax - arr[j * 3];
          const dy = ay - arr[j * 3 + 1];
          const dz = az - arr[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < thresholdSq) {
            lineArr[vertexCount * 3] = ax;
            lineArr[vertexCount * 3 + 1] = ay;
            lineArr[vertexCount * 3 + 2] = az;
            vertexCount++;

            lineArr[vertexCount * 3] = arr[j * 3];
            lineArr[vertexCount * 3 + 1] = arr[j * 3 + 1];
            lineArr[vertexCount * 3 + 2] = arr[j * 3 + 2];
            vertexCount++;
          }
        }
      }

      linesGeo.setDrawRange(0, vertexCount);
      lineAttr.needsUpdate = true;
    };

    const animate = () => {
      if (isPaused) return;
      animationFrameId = window.requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const lerpFactor = prefersReducedMotion ? 0.04 : 0.055;

      state.mouseX += (state.targetMouseX - state.mouseX) * lerpFactor;
      state.mouseY += (state.targetMouseY - state.mouseY) * lerpFactor;
      state.scrollProgress +=
        (state.targetScrollProgress - state.scrollProgress) * 0.06;

      const s = state.scrollProgress;
      const desktop = isDesktop();

      const baseHeroX = desktop ? 2.25 : 0;
      const scrollShiftX = desktop
        ? Math.cos(s * Math.PI * 2.2) * 2.15 + (s > 0.15 ? -0.35 : 0.1)
        : Math.sin(s * Math.PI * 2) * 0.65;
      const targetX =
        (desktop
          ? baseHeroX * (1 - Math.min(1, s * 3.5)) +
            scrollShiftX * Math.min(1, s * 3.5)
          : scrollShiftX) +
        state.mouseX * 0.38;

      const targetY =
        (desktop ? 0.1 - s * 0.45 : 1.05 - s * 1.4) + state.mouseY * 0.28;
      const targetZ = desktop ? -s * 1.35 : -1.2 - s * 0.8;
      const targetScale = desktop ? 1.0 - s * 0.12 : 0.78 - s * 0.08;

      coreGroup.position.x += (targetX - coreGroup.position.x) * 0.07;
      coreGroup.position.y += (targetY - coreGroup.position.y) * 0.07;
      coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.07;
      coreGroup.scale.setScalar(
        coreGroup.scale.x + (targetScale - coreGroup.scale.x) * 0.07
      );

      const rotSpeed = prefersReducedMotion ? 0.04 : 0.18;
      coreGroup.rotation.y =
        elapsed * rotSpeed + s * Math.PI * 2.4 + state.mouseX * 0.35;
      coreGroup.rotation.x =
        Math.sin(elapsed * 0.25) * 0.12 +
        s * Math.PI * 0.65 -
        state.mouseY * 0.28;

      innerCore.rotation.y = -elapsed * (rotSpeed * 1.45);
      innerCore.rotation.z = elapsed * (rotSpeed * 0.8);

      ring1.rotation.z = elapsed * (prefersReducedMotion ? 0.02 : 0.12);
      ring2.rotation.z = -elapsed * (prefersReducedMotion ? 0.02 : 0.09);

      updateConnections(elapsed);
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        isPaused = true;
        if (animationFrameId !== null) {
          window.cancelAnimationFrame(animationFrameId);
          animationFrameId = null;
        }
      } else if (isPaused) {
        isPaused = false;
        clock.getDelta();
        animate();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    animate();

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);

      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, []);

  return <canvas id="bg-canvas" ref={canvasRef} aria-hidden="true" />;
}

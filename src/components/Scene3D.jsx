import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Escena 3D interactiva (WebGL / Three.js)
 * Red neuronal 3D profunda + Núcleo de IA con pulsos sinápticos, parallax y cámara dirigida por scroll.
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050811, 0.045);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 9.2);

    // Iluminación dramática
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.85));

    const keyLight = new THREE.DirectionalLight(0x00f0ff, 2.8);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x6366f1, 2.2);
    fillLight.position.set(-6, -4, 5);
    scene.add(fillLight);

    const corePointLight = new THREE.PointLight(0x00f0ff, 3.2, 18);
    corePointLight.position.set(0, 0, 3);
    scene.add(corePointLight);

    // ================= 1. NÚCLEO CENTRAL DE IA =================
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Icosaedro exterior wireframe luminoso (ultra sutil y transparente)
    const outerGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.13
    });
    coreGroup.add(new THREE.Mesh(outerGeo, outerMat));

    // Nodos brillantes en vértices del icosaedro
    coreGroup.add(
      new THREE.Points(
        outerGeo,
        new THREE.PointsMaterial({
          color: 0xa5f3fc,
          size: 0.045,
          transparent: true,
          opacity: 0.38,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      )
    );

    // Núcleo interno facetado translúcido
    const innerGeo = new THREE.OctahedronGeometry(1.28, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.3,
      metalness: 0.75,
      roughness: 0.2,
      flatShading: true,
      transparent: true,
      opacity: 0.34
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerCore);

    innerCore.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(innerGeo),
        new THREE.LineBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.32
        })
      )
    );

    // 3 Anillos orbitales holográficos sutiles
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.014, 12, 110),
      new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.16
      })
    );
    ring1.rotation.set(Math.PI / 2.5, Math.PI / 7, 0);
    coreGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.45, 0.012, 12, 110),
      new THREE.MeshBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.14
      })
    );
    ring2.rotation.set(-Math.PI / 3.1, Math.PI / 4, Math.PI / 6);
    coreGroup.add(ring2);

    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(3.9, 0.01, 12, 110),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.1
      })
    );
    ring3.rotation.set(Math.PI / 5, -Math.PI / 3, 0);
    coreGroup.add(ring3);

    // ================= 2. RED NEURONAL 3D EN TODO EL ESPACIO =================
    const neuralGroup = new THREE.Group();
    scene.add(neuralGroup);

    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 55 : 110;
    const nodePositions = new Float32Array(nodeCount * 3);
    const nodeColors = new Float32Array(nodeCount * 3);
    const nodeMeta = [];

    const cyanColor = new THREE.Color(0x00f0ff);
    const indigoColor = new THREE.Color(0x818cf8);
    const skyColor = new THREE.Color(0x38bdf8);

    for (let i = 0; i < nodeCount; i++) {
      const spreadX = isMobile ? 9 : 16;
      const spreadY = isMobile ? 10 : 11;
      const x = (Math.random() - 0.5) * spreadX;
      const y = (Math.random() - 0.5) * spreadY;
      const z = (Math.random() - 0.5) * 11 - 1.5;

      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      const c = i % 3 === 0 ? cyanColor : i % 3 === 1 ? indigoColor : skyColor;
      nodeColors[i * 3] = c.r;
      nodeColors[i * 3 + 1] = c.g;
      nodeColors[i * 3 + 2] = c.b;

      nodeMeta.push({
        baseX: x,
        baseY: y,
        baseZ: z,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.65
      });
    }

    const neuralGeo = new THREE.BufferGeometry();
    neuralGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(nodePositions, 3)
    );
    neuralGeo.setAttribute("color", new THREE.BufferAttribute(nodeColors, 3));

    const neuralPoints = new THREE.Points(
      neuralGeo,
      new THREE.PointsMaterial({
        size: 0.055,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    neuralGroup.add(neuralPoints);

    // Conexiones sinápticas finas de la red neuronal
    const maxSynapses = nodeCount * 5;
    const synapsePositions = new Float32Array(maxSynapses * 6);
    const synapseGeo = new THREE.BufferGeometry();
    synapseGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(synapsePositions, 3)
    );
    synapseGeo.setDrawRange(0, 0);

    const synapseLines = new THREE.LineSegments(
      synapseGeo,
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.14,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    neuralGroup.add(synapseLines);

    // Pulsos finos de datos viajando por la red neuronal
    const pulseCount = isMobile ? 16 : 32;
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(pulsePositions, 3)
    );
    const pulsePoints = new THREE.Points(
      pulseGeo,
      new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: 0.085,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    neuralGroup.add(pulsePoints);

    const pulsePairs = Array.from({ length: pulseCount }, () => ({
      a: Math.floor(Math.random() * nodeCount),
      b: Math.floor(Math.random() * nodeCount),
      t: Math.random(),
      speed: 0.25 + Math.random() * 0.45
    }));

    const state = {
      mouseX: 0,
      mouseY: 0,
      targetMouseX: 0,
      targetMouseY: 0,
      scrollProgress: 0,
      targetScrollProgress: 0,
      synapseBurst: 0,
      cardActive: false,
      cardX: 0,
      cardY: 0,
      smoothCardX: 0,
      smoothCardY: 0,
      cardInfluence: 0
    };

    const onSectionEnter = () => {
      if (!prefersReducedMotion) {
        state.synapseBurst = 1.0;
      }
    };

    const onCardHover = (event) => {
      const { active, nx, ny } = event.detail || {};
      state.cardActive = Boolean(active);
      if (active) {
        state.cardX = nx * 5.2;
        state.cardY = ny * 3.0;
        if (!prefersReducedMotion) {
          state.synapseBurst = Math.max(state.synapseBurst, 0.55);
        }
      }
    };

    window.addEventListener("raev:section-enter", onSectionEnter);
    window.addEventListener("raev:card-hover", onCardHover);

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
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(width, height);
      updateScrollTarget();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    updateScrollTarget();

    const isDesktop = () => window.innerWidth >= 1080;
    coreGroup.position.set(isDesktop() ? 2.3 : 0, isDesktop() ? 0.1 : 1.15, 0);

    let animationFrameId = null;
    let isPaused = false;
    const clock = new THREE.Clock();

    const updateNeuralField = (time, dt) => {
      const posAttr = neuralGeo.getAttribute("position");
      const arr = posAttr.array;

      for (let i = 0; i < nodeCount; i++) {
        const m = nodeMeta[i];
        const amp = prefersReducedMotion ? 0 : 0.18;
        let nx = m.baseX + Math.sin(time * m.speed + m.phase) * amp;
        let ny = m.baseY + Math.cos(time * m.speed + m.phase) * amp;
        const nz =
          m.baseZ + Math.sin(time * 0.5 * m.speed + m.phase) * amp;

        // Atracción sináptica sutil hacia la tarjeta activa
        if (state.cardInfluence > 0.01) {
          const dx = state.smoothCardX - nx;
          const dy = state.smoothCardY - ny;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18) {
            const pull = (1 - distSq / 18) * 0.24 * state.cardInfluence;
            nx += dx * pull;
            ny += dy * pull;
          }
        }

        arr[i * 3] = nx;
        arr[i * 3 + 1] = ny;
        arr[i * 3 + 2] = nz;
      }
      posAttr.needsUpdate = true;

      const synAttr = synapseGeo.getAttribute("position");
      const synArr = synAttr.array;
      let vertexCount = 0;
      const thresholdSq = 3.2 * 3.2;

      for (let i = 0; i < nodeCount; i++) {
        const ax = arr[i * 3];
        const ay = arr[i * 3 + 1];
        const az = arr[i * 3 + 2];

        for (let j = i + 1; j < nodeCount; j++) {
          if (vertexCount >= maxSynapses * 2) break;
          const dx = ax - arr[j * 3];
          const dy = ay - arr[j * 3 + 1];
          const dz = az - arr[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < thresholdSq) {
            synArr[vertexCount * 3] = ax;
            synArr[vertexCount * 3 + 1] = ay;
            synArr[vertexCount * 3 + 2] = az;
            vertexCount++;

            synArr[vertexCount * 3] = arr[j * 3];
            synArr[vertexCount * 3 + 1] = arr[j * 3 + 1];
            synArr[vertexCount * 3 + 2] = arr[j * 3 + 2];
            vertexCount++;
          }
        }
      }
      synapseGeo.setDrawRange(0, vertexCount);
      synAttr.needsUpdate = true;

      // Actualizar pulsos de datos
      const pAttr = pulseGeo.getAttribute("position");
      const pArr = pAttr.array;
      for (let i = 0; i < pulseCount; i++) {
        const pair = pulsePairs[i];
        if (!prefersReducedMotion) {
          pair.t += dt * pair.speed;
          if (pair.t >= 1) {
            pair.t = 0;
            pair.a = pair.b;
            pair.b = Math.floor(Math.random() * nodeCount);
          }
        }
        const ax = arr[pair.a * 3];
        const ay = arr[pair.a * 3 + 1];
        const az = arr[pair.a * 3 + 2];
        const bx = arr[pair.b * 3];
        const by = arr[pair.b * 3 + 1];
        const bz = arr[pair.b * 3 + 2];

        pArr[i * 3] = ax + (bx - ax) * pair.t;
        pArr[i * 3 + 1] = ay + (by - ay) * pair.t;
        pArr[i * 3 + 2] = az + (bz - az) * pair.t;
      }
      pAttr.needsUpdate = true;
    };

    const animate = () => {
      if (isPaused) return;
      animationFrameId = window.requestAnimationFrame(animate);

      const dt = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;
      const lerpFactor = prefersReducedMotion ? 0.04 : 0.06;

      state.mouseX += (state.targetMouseX - state.mouseX) * lerpFactor;
      state.mouseY += (state.targetMouseY - state.mouseY) * lerpFactor;
      state.scrollProgress +=
        (state.targetScrollProgress - state.scrollProgress) * 0.06;

      const s = state.scrollProgress;
      const desktop = isDesktop();

      // Decaimiento suave del pulso sináptico e interacción con tarjetas
      state.synapseBurst *= 0.93;
      state.smoothCardX += (state.cardX - state.smoothCardX) * 0.08;
      state.smoothCardY += (state.cardY - state.smoothCardY) * 0.08;
      state.cardInfluence +=
        ((state.cardActive ? 1 : 0) - state.cardInfluence) * 0.08;

      const burst = state.synapseBurst;
      synapseLines.material.opacity =
        0.14 + burst * 0.24 + state.cardInfluence * 0.08;
      corePointLight.intensity = 2.4 + burst * 1.6;
      innerMat.emissiveIntensity = 0.3 + burst * 0.3;

      // Inmersión de cámara a través de la red neuronal al hacer scroll y en pulsos de sección
      const targetCamX = state.mouseX * 0.7 + Math.sin(s * Math.PI * 2) * 0.6;
      const targetCamY = state.mouseY * 0.45 - s * 0.4;
      const targetCamZ = 8.9 - Math.sin(s * Math.PI) * 2.1 - burst * 0.65;
      camera.position.x += (targetCamX - camera.position.x) * 0.055;
      camera.position.y += (targetCamY - camera.position.y) * 0.055;
      camera.position.z += (targetCamZ - camera.position.z) * 0.055;
      camera.lookAt(0, -s * 0.25, 0);

      // Coreografía del núcleo central
      const baseHeroX = desktop ? 2.3 : 0;
      const scrollShiftX = desktop
        ? Math.cos(s * Math.PI * 2.2) * 2.35
        : Math.sin(s * Math.PI * 2) * 0.7;
      const targetX =
        (desktop
          ? baseHeroX * (1 - Math.min(1, s * 3.2)) +
            scrollShiftX * Math.min(1, s * 3.2)
          : scrollShiftX) +
        state.mouseX * 0.45;
      const targetY =
        (desktop ? 0.1 - s * 0.35 : 1.05 - s * 1.2) + state.mouseY * 0.32;
      const targetZ = desktop ? -s * 1.1 : -1.2 - s * 0.7;
      const targetScale = desktop ? 1.05 - s * 0.12 : 0.8 - s * 0.08;

      coreGroup.position.x += (targetX - coreGroup.position.x) * 0.07;
      coreGroup.position.y += (targetY - coreGroup.position.y) * 0.07;
      coreGroup.position.z += (targetZ - coreGroup.position.z) * 0.07;
      coreGroup.scale.setScalar(
        coreGroup.scale.x + (targetScale - coreGroup.scale.x) * 0.07
      );

      const rotSpeed = prefersReducedMotion ? 0.04 : 0.22;
      coreGroup.rotation.y =
        elapsed * rotSpeed + s * Math.PI * 2.8 + state.mouseX * 0.42;
      coreGroup.rotation.x =
        Math.sin(elapsed * 0.3) * 0.16 +
        s * Math.PI * 0.75 -
        state.mouseY * 0.32;

      innerCore.rotation.y = -elapsed * (rotSpeed * 1.6);
      innerCore.rotation.z = elapsed * (rotSpeed * 0.9);

      ring1.rotation.z = elapsed * (prefersReducedMotion ? 0.02 : 0.18);
      ring2.rotation.z = -elapsed * (prefersReducedMotion ? 0.02 : 0.14);
      ring3.rotation.x = elapsed * (prefersReducedMotion ? 0.02 : 0.11);

      neuralGroup.rotation.y = s * 0.55 + state.mouseX * 0.14;
      neuralGroup.rotation.x = -s * 0.25 - state.mouseY * 0.1;

      updateNeuralField(elapsed, dt);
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
      window.removeEventListener("raev:section-enter", onSectionEnter);
      window.removeEventListener("raev:card-hover", onCardHover);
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

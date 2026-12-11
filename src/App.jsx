import { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import SolutionsTech from "./components/SolutionsTech";
import ContactFooter from "./components/ContactFooter";
import FloatingActions from "./components/FloatingActions";
import { useIntersectionFade } from "./hooks/useIntersectionFade";

const Scene3D = lazy(() => import("./components/Scene3D"));

export default function App() {
  useIntersectionFade();
  const [mountScene, setMountScene] = useState(false);

  useEffect(() => {
    // Carga diferida de Three.js para no bloquear hidratación ni LCP
    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(() => setMountScene(true), {
        timeout: 800
      });
      return () => window.cancelIdleCallback(idleId);
    }
    const timer = window.setTimeout(() => setMountScene(true), 120);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {mountScene ? (
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      ) : null}
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-ambient" aria-hidden="true" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Projects />
        <SolutionsTech />
      </main>

      <FloatingActions />
      <ContactFooter />
    </>
  );
}

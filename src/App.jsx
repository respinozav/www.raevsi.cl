import Scene3D from "./components/Scene3D";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import TechnologiesSection from "./components/TechnologiesSection";
import ClientsSection from "./components/ClientsSection";
import WhyRaevSection from "./components/WhyRaevSection";
import ProcessSection from "./components/ProcessSection";
import FaqSection from "./components/FaqSection";
import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";
import { useIntersectionFade } from "./hooks/useIntersectionFade";
import { landingService } from "./services/landingService";

export default function App() {
  useIntersectionFade();
  const { services, technologies, clients, workflow, faqs } =
    landingService.getStaticContent();

  return (
    <>
      <Scene3D />
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-ambient" aria-hidden="true" />

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection services={services} />
        <TechnologiesSection technologies={technologies} />
        <ClientsSection clients={clients} />
        <WhyRaevSection />
        <ProcessSection workflow={workflow} />
        <FaqSection faqs={faqs} />
      </main>

      <FloatingActions />
      <Footer />
    </>
  );
}

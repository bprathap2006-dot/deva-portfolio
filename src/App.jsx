import { useCallback, useState } from 'react';
import Preloader from './components/Preloader';
import ParticleCanvas from './components/ParticleCanvas';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MetricsStrip from './components/MetricsStrip';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import ExperienceCertsAccordion from './components/ExperienceCertsAccordion';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [modalItem, setModalItem] = useState(null);

  const handleLoaded = useCallback(() => setLoaded(true), []);

  return (
    <div className="relative min-h-screen bg-[#070709] text-zinc-100">
      {!loaded && <Preloader onComplete={handleLoaded} />}

      {/* Fixed subtle grid + glowing red ember & bokeh canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grid-subtle opacity-40"
      />
      <ParticleCanvas />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <MetricsStrip />
        <ProjectsSection onSelectProject={setModalItem} />
        <AboutSection />
        <ExperienceCertsAccordion />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer />

      <DetailModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}

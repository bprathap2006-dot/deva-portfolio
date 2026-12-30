import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import DetailModal from './components/DetailModal';

export default function App() {
  const [modalItem, setModalItem] = useState(null);

  return (
    <div className="relative min-h-screen bg-[#0b1120] text-slate-100">
      {/* Subtle grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-subtle-grid opacity-70"
      />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection onSelectActivity={setModalItem} />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setModalItem} />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <DetailModal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}

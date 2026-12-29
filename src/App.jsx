import { useCallback, useState } from 'react';
import { Check } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import ParticleCanvas from './components/ParticleCanvas';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import MetricsStrip from './components/MetricsStrip';
import ProjectsSection from './components/ProjectsSection';
import AboutSection from './components/AboutSection';
import CertificationsSection from './components/CertificationsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [customPortrait, setCustomPortrait] = useState(null);
  const [portraitMode, setPortraitMode] = useState('studio'); // 'studio' | 'original'
  const [toast, setToast] = useState(null);

  const handleComplete = useCallback(() => setLoaded(true), []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2600);
  }, []);

  const activePortrait =
    customPortrait ||
    (portraitMode === 'studio' ? PROFILE.portraitStudio : PROFILE.portraitOriginal);

  return (
    <div className="relative min-h-screen bg-[#070709] text-zinc-100">
      {!loaded && <Preloader onComplete={handleComplete} />}

      {/* Fixed subtle grid + drifting crimson ember particle canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grid-subtle opacity-45"
      />
      <ParticleCanvas />

      <Navbar />

      <main className="relative z-10">
        <HeroSection
          portraitSrc={activePortrait}
          portraitMode={portraitMode}
          hasCustomPortrait={Boolean(customPortrait)}
          onPortraitUpload={(url) => {
            setCustomPortrait(url);
            showToast('Portrait updated!');
          }}
          onTogglePortraitMode={() =>
            setPortraitMode((m) => (m === 'studio' ? 'original' : 'studio'))
          }
          onResetPortrait={() => {
            setCustomPortrait(null);
            setPortraitMode('studio');
            showToast('Restored default portrait.');
          }}
        />
        <MetricsStrip />
        <ProjectsSection />
        <AboutSection portraitSrc={activePortrait} />
        <CertificationsSection />
        <SkillsSection />
        <ContactSection onNotify={showToast} />
      </main>

      <Footer />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2 rounded-full border border-[#e11d48]/50 bg-[#0d0a0f]/95 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_35px_rgba(225,29,72,0.35)] backdrop-blur-xl"
        >
          <Check className="h-3.5 w-3.5 text-[#ff1e42]" />
          {toast}
        </div>
      )}
    </div>
  );
}

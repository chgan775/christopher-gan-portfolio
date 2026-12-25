import { useEffect, useState } from 'react';
import { bind, play, setEnabled, unlock } from 'cuelume';
import { useLenis } from './hooks/useLenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import HobbiesSection from './components/HobbiesSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const { scrollTo } = useLenis();
  const [wavesPaused, setWavesPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => bind(), []);

  const handleToggleSound = async () => {
    if (soundEnabled) {
      setEnabled(false);
      setSoundEnabled(false);
      return;
    }

    setEnabled(true);
    const unlocked = await unlock();
    setSoundEnabled(unlocked);
    if (unlocked) {
      play('toggle', { direction: 'forward', emphasis: 'subtle' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#111111]">
      <Navbar
        onNavigate={scrollTo}
        wavesPaused={wavesPaused}
        onToggleWaves={() => setWavesPaused(prev => !prev)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main>
        <HeroSection onNavigate={scrollTo} wavesPaused={wavesPaused} />
        <AboutSection />
        <HobbiesSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollTo} />
    </div>
  );
}

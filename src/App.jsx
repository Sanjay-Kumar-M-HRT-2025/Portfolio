import { useCallback, useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';
import WorkSection from './components/WorkSection';
import { ROLE_RESUMES } from './data/portfolioData';
import { DEFAULT_MOOD, NAV_LINKS } from './data/siteContent';
import { useActiveSection, useIsScrolled } from './hooks/useScrollEffects';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = ['hero', ...NAV_LINKS.map((link) => link.id)];

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const isScrolled = useIsScrolled();
  const activeSection = useActiveSection(SECTION_IDS);
  const [mood, setMood] = useState(DEFAULT_MOOD);
  const [resumeOpen, setResumeOpen] = useState(false);

  // The chosen mood colours the whole page, not only the hero.
  useEffect(() => {
    const { style } = document.documentElement;
    style.setProperty('--flood', mood.flood);
    style.setProperty('--on-flood', mood.ink);
  }, [mood]);

  const openResume = useCallback(() => setResumeOpen(true), []);
  const closeResume = useCallback(() => setResumeOpen(false), []);

  return (
    <>
      <Navbar isScrolled={isScrolled} activeSection={activeSection} />
      <main>
        <HeroSection
          mood={mood}
          onMoodChange={setMood}
          onOpenResume={openResume}
          isDark={isDark}
          onToggleTheme={toggleTheme}
        />
        <WorkSection />
        <ProjectsSection />
        <SkillsSection />
        <AboutSection />
        <ContactSection onOpenResume={openResume} />
      </main>
      <ResumeModal isOpen={resumeOpen} initialRoleId={ROLE_RESUMES[0].id} onClose={closeResume} />
    </>
  );
}

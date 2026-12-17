import { useCallback, useState } from 'react';
import AboutSection from './components/AboutSection';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import EducationSection from './components/EducationSection';
import ExperienceSection from './components/ExperienceSection';
import HeroSection from './components/HeroSection';
import IntroVideoModal from './components/IntroVideoModal';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import ScrollTopButton from './components/ScrollTopButton';
import SkillsSection from './components/SkillsSection';
import { PERSONAL_DETAILS, ROLE_RESUMES } from './data/portfolioData';
import { useActiveSection, useScrollProgress } from './hooks/useScrollEffects';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = ['hero', 'about', 'experience', 'projects', 'skills', 'education', 'contact'];

export default function App() {
  const { themeMode, setThemeMode, palette, setPalette } = useTheme();
  const { progress, isScrolled } = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);

  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [resumeRoleId, setResumeRoleId] = useState(ROLE_RESUMES[0].id);
  const [introVideoOpen, setIntroVideoOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedSkillFilter, setSelectedSkillFilter] = useState('');
  const [commandOpen, setCommandOpen] = useState(false);

  const handleOpenResume = useCallback((roleId) => {
    if (roleId) setResumeRoleId(roleId);
    setResumeModalOpen(true);
  }, []);

  const handleSkillClick = useCallback((skillName) => {
    setSelectedSkillFilter(skillName);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleToggleCommand = useCallback((mode) => {
    if (mode === 'toggle') setCommandOpen((prev) => !prev);
    else setCommandOpen(false);
  }, []);

  return (
    <div className="min-h-screen bg-pastel-canvas relative overflow-x-clip">
      <Navbar
        progress={progress}
        isScrolled={isScrolled}
        activeSection={activeSection}
        themeMode={themeMode}
        setThemeMode={setThemeMode}
        palette={palette}
        setPalette={setPalette}
        onOpenResume={handleOpenResume}
        onOpenCommandPalette={() => setCommandOpen(true)}
      />

      <main>
        <HeroSection
          onOpenResume={handleOpenResume}
          onOpenIntroVideo={() => setIntroVideoOpen(true)}
          palette={palette}
          setPalette={setPalette}
        />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection
          selectedSkillFilter={selectedSkillFilter}
          onClearSkillFilter={() => setSelectedSkillFilter('')}
          onSelectProject={setSelectedProject}
        />
        <SkillsSection onSkillClick={handleSkillClick} />
        <EducationSection />
        <ContactSection onOpenResume={handleOpenResume} />
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-8 sm:py-10 mt-6">
        <div className="fluid-shell flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg font-display text-xs font-extrabold dark-icon-badge">
              SK
            </span>
            <span>
              Crafted by <strong className="text-[var(--text-primary)]">SK</strong> • Software
              Engineer
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 font-mono">
            <button
              type="button"
              onClick={() => handleOpenResume()}
              className="rounded-lg px-2.5 py-1 bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
            >
              Role Résumés
            </button>
            <button
              type="button"
              onClick={() => setIntroVideoOpen(true)}
              className="rounded-lg px-2.5 py-1 bg-[var(--ink-dark)] text-[var(--ink-on-dark)] hover:opacity-90 transition-opacity"
            >
              Intro Video
            </button>
            <a
              href={PERSONAL_DETAILS.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)] font-semibold transition-colors"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_DETAILS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[var(--text-primary)] font-semibold transition-colors"
            >
              LinkedIn
            </a>
            <span>© {new Date().getFullYear()} SK</span>
          </div>
        </div>
      </footer>

      {/* Modals & Floating Controls */}
      <ResumeModal
        isOpen={resumeModalOpen}
        initialRoleId={resumeRoleId}
        onClose={() => setResumeModalOpen(false)}
      />

      <IntroVideoModal
        isOpen={introVideoOpen}
        onClose={() => setIntroVideoOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenResume={handleOpenResume}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={handleToggleCommand}
        onOpenResume={handleOpenResume}
        onOpenIntroVideo={() => setIntroVideoOpen(true)}
        setThemeMode={setThemeMode}
        setPalette={setPalette}
      />

      <ScrollTopButton progress={progress} />
    </div>
  );
}

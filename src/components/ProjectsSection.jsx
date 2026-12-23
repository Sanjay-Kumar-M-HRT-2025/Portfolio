import { useMemo, useState } from 'react';
import { ArrowUpRight, Filter, Layers, Sparkles, X } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

const CATEGORIES = ['All', 'Enterprise / Production', 'Full-Stack', 'Cross-Platform / ML', 'Frontend'];

export default function ProjectsSection({
  selectedSkillFilter,
  onClearSkillFilter,
  onSelectProject,
}) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const catMatch = activeCategory === 'All' || project.category === activeCategory;
      const skillMatch =
        !selectedSkillFilter ||
        project.techStack.some((t) =>
          t.toLowerCase().includes(selectedSkillFilter.toLowerCase().replace('.js', ''))
        ) ||
        project.shortDesc.toLowerCase().includes(selectedSkillFilter.toLowerCase());
      return catMatch && skillMatch;
    });
  }, [activeCategory, selectedSkillFilter]);

  return (
    <SectionStage
      id="projects"
      indexLabel="03 · Production & Academic Builds"
      title="Featured Projects"
      subtitle="Click any card to inspect architecture"
      variant="projects"
    >
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] mr-1">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all border ${
                  active
                    ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                    : 'bg-white/85 dark:bg-zinc-900/75 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {selectedSkillFilter && (
          <button
            type="button"
            onClick={onClearSkillFilter}
            className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)]"
          >
            <span>Skill: {selectedSkillFilter}</span>
            <X className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
          </button>
        )}
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <SpotlightCard className="p-10 text-center space-y-3 pastel-surface-3">
          <p className="text-sm text-[var(--text-secondary)]">
            No projects match the combined filter ({activeCategory} + {selectedSkillFilter}).
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              onClearSkillFilter();
            }}
            className="rounded-xl px-4 py-2 text-xs font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)]"
          >
            Reset All Filters
          </button>
        </SpotlightCard>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project, idx) => {
            const pastel = ['pastel-surface-1', 'pastel-surface-2', 'pastel-surface-3', 'pastel-surface-4'][idx % 4];
            return (
              <SpotlightCard
                key={project.id}
                tilt
                onClick={() => onSelectProject(project)}
                className={`p-5 sm:p-6 flex flex-col justify-between group ${pastel}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-mono font-semibold bg-[var(--ink-dark)] text-[var(--ink-on-dark)]">
                      {project.featured ? (
                        <Sparkles className="h-3 w-3 text-[var(--icon-accent)]" />
                      ) : (
                        <Layers className="h-3 w-3 text-[var(--icon-accent)]" />
                      )}
                      {project.category}
                    </span>
                    <span className="text-[11px] font-mono text-[var(--text-secondary)]">
                      ({project.period})
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold group-hover:underline">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-mono font-semibold text-[var(--accent-1)]">
                    {project.role}
                  </p>

                  <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md px-2 py-0.5 text-[11px] font-mono bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded-md px-2 py-0.5 text-[11px] font-mono text-[var(--text-muted)]">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs font-bold text-[var(--text-primary)]">
                    <span>Inspect Architecture</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg dark-icon-badge transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      )}
    </SectionStage>
  );
}

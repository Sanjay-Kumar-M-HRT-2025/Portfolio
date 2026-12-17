import { useMemo, useState } from 'react';
import { Code2, Cpu, Database, Search, Sparkles, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

const CATEGORY_ICONS = {
  Frontend: Code2,
  'Backend & APIs': Cpu,
  'Databases & Cloud': Database,
  'Tools & Version Control': Wrench,
  'AI Tools': Sparkles,
};

export default function SkillsSection({ onSkillClick }) {
  const [activeTab, setActiveTab] = useState('All');
  const [query, setQuery] = useState('');

  const visibleCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILL_CATEGORIES.filter((cat) => activeTab === 'All' || cat.id === activeTab)
      .map((cat) => ({
        ...cat,
        skills: cat.skills.filter(
          (s) =>
            !q ||
            s.name.toLowerCase().includes(q) ||
            s.note.toLowerCase().includes(q) ||
            cat.label.toLowerCase().includes(q)
        ),
      }))
      .filter((cat) => cat.skills.length > 0);
  }, [activeTab, query]);

  return (
    <SectionStage
      id="skills"
      indexLabel="04 · Technical Tools & Arsenal"
      title="Skills & Technical Tools"
      subtitle="Featuring your coding motion GIF & stack"
      variant="skills"
    >
      {/* Top Search & Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('All')}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all border ${
              activeTab === 'All'
                ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                : 'bg-white/85 dark:bg-zinc-900/75 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            const active = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all border ${
                  active
                    ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                    : 'bg-white/85 dark:bg-zinc-900/75 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.id}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72 shrink-0">
          <Search className="h-4 w-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tool or skill..."
            className="w-full rounded-xl pl-10 pr-4 py-2 text-xs sm:text-sm bg-white/90 dark:bg-zinc-900/80 border border-[var(--border-subtle)] focus:border-[var(--ink-dark)] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {/* Categories Grid */}
      <div className="space-y-5">
        {visibleCategories.map((cat, cIdx) => {
          const Icon = CATEGORY_ICONS[cat.id] || Code2;
          const pastel = ['pastel-surface-1', 'pastel-surface-2', 'pastel-surface-3', 'pastel-surface-4'][cIdx % 4];
          return (
            <SpotlightCard key={cat.id} className={`p-5 sm:p-6 ${pastel}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl dark-icon-badge">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold">{cat.label}</h3>
                    <p className="text-xs text-[var(--text-secondary)]">{cat.summary}</p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-[var(--text-muted)]">
                  Click any skill → filter projects
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {cat.skills.map((skill) => (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => onSkillClick(skill.name)}
                    className="group text-left rounded-xl p-3.5 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] hover:border-[var(--ink-dark)] hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-[var(--text-primary)] group-hover:underline">
                        {skill.name}
                      </span>
                      <span className="rounded-md px-2 py-0.5 text-[10px] font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)] shrink-0">
                        {skill.level}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-snug">
                      {skill.note}
                    </p>
                  </button>
                ))}
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </SectionStage>
  );
}

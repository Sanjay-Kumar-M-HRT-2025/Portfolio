import { useState } from 'react';
import { Briefcase, CheckCircle2, FolderGit2, Layers, Sparkles } from 'lucide-react';
import { EXPERIENCE_DATA } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

export default function ExperienceSection() {
  const [activeProductId, setActiveProductId] = useState(EXPERIENCE_DATA.products[0].id);
  const [activeRepoIdx, setActiveRepoIdx] = useState(0);

  const activeProduct =
    EXPERIENCE_DATA.products.find((p) => p.id === activeProductId) || EXPERIENCE_DATA.products[0];
  const activeRepo = activeProduct.repos[activeRepoIdx] || activeProduct.repos[0];

  const handleSelectProduct = (id) => {
    setActiveProductId(id);
    setActiveRepoIdx(0);
  };

  return (
    <SectionStage
      id="experience"
      indexLabel="02 · Career & Production Systems"
      title="Work Experience"
      subtitle={`${EXPERIENCE_DATA.role} @ ${EXPERIENCE_DATA.company}`}
      variant="experience"
    >
      <div className="space-y-5">
        {/* Company Banner + Product Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 pastel-surface-2 border border-[var(--border-subtle)] text-xs">
            <span className="flex h-6 w-6 items-center justify-center rounded-lg dark-icon-badge">
              <Briefcase className="h-3.5 w-3.5" />
            </span>
            <span className="font-bold">{EXPERIENCE_DATA.role}</span>
            <span className="text-[var(--text-muted)]">@</span>
            <span className="font-bold text-[var(--accent-1)]">{EXPERIENCE_DATA.company}</span>
            <span className="hidden sm:inline text-[var(--text-muted)]">• {EXPERIENCE_DATA.period}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {EXPERIENCE_DATA.products.map((product, idx) => {
            const isActive = product.id === activeProductId;
            const pastel = idx === 0 ? 'pastel-surface-1' : 'pastel-surface-3';
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => handleSelectProduct(product.id)}
                className={`text-left rounded-2xl p-5 transition-all duration-200 border ${
                  isActive
                    ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)] shadow-md'
                    : `${pastel} border-[var(--border-subtle)] hover:border-[var(--ink-dark)]`
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-lg font-bold">{product.name}</span>
                  <span
                    className={`rounded-lg px-2.5 py-0.5 text-[11px] font-mono ${
                      isActive
                        ? 'bg-white/15 text-[var(--icon-accent)]'
                        : 'bg-white/85 dark:bg-zinc-900/75 text-[var(--text-secondary)]'
                    }`}
                  >
                    {product.period}
                  </span>
                </div>
                <p
                  className={`mt-1 text-xs sm:text-sm ${
                    isActive ? 'opacity-85' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {product.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Product Detail Card */}
        <SpotlightCard className="p-5 sm:p-7 pastel-surface-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            <div className="lg:col-span-7 space-y-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)]">
                    <Layers className="h-3.5 w-3.5 text-[var(--icon-accent)]" />
                    {activeProduct.name}
                  </span>
                  <span className="text-xs font-mono text-[var(--text-secondary)]">
                    ({activeProduct.period})
                  </span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold">{activeProduct.subtitle}</h3>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                  {activeProduct.summary}
                </p>
              </div>

              <ul className="space-y-2.5">
                {activeProduct.highlights.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]">
                    <CheckCircle2 className="h-4 w-4 text-[var(--text-primary)] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 pt-1">
                {activeProduct.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg px-3 py-1 text-xs font-mono bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Clickable Repo / Phase Explorer */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl p-5 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)]">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono uppercase tracking-wider font-semibold flex items-center gap-1.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md dark-icon-badge">
                      <FolderGit2 className="h-3.5 w-3.5" />
                    </span>
                    {activeProduct.id === 'goldis'
                      ? '4-Repo Explorer'
                      : 'Delivery Phases'}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--accent-1)] font-semibold">
                    Click tab
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  {activeProduct.repos.map((repo, idx) => {
                    const selected = idx === activeRepoIdx;
                    return (
                      <button
                        key={repo.name}
                        type="button"
                        onClick={() => setActiveRepoIdx(idx)}
                        className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition-all border ${
                          selected
                            ? 'bg-[var(--ink-dark)] text-[var(--ink-on-dark)] border-[var(--ink-dark)]'
                            : 'bg-[var(--bg-muted)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--ink-dark)]'
                        }`}
                      >
                        <span className="block truncate">{repo.name}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-xl p-4 pastel-surface-1 border border-[var(--border-subtle)] space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-base font-bold">{activeRepo.name}</h4>
                    <Sparkles className="h-4 w-4 text-[var(--accent-1)]" />
                  </div>
                  <p className="text-xs font-mono font-semibold text-[var(--accent-1)]">
                    {activeRepo.focus}
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {activeRepo.details}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>Role: Software Engineer</span>
                <span>SK · Production</span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </SectionStage>
  );
}

import { Award, Building2, Calendar, GraduationCap, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

const PASTELS = ['pastel-surface-1', 'pastel-surface-2', 'pastel-surface-3', 'pastel-surface-4'];

function getLevelTag(degree, idx) {
  const lower = degree.toLowerCase();
  if (lower.includes('master') || lower.includes('mca')) return 'Postgraduate';
  if (lower.includes('bachelor') || lower.includes('bca')) return 'Undergraduate';
  if (lower.includes('higher secondary') || lower.includes('hsc')) return 'Higher Secondary';
  if (lower.includes('secondary') || lower.includes('sslc')) return 'Secondary School';
  return `Milestone 0${idx + 1}`;
}

function parsePercentage(score) {
  const num = parseFloat(String(score).replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(num)) return 85;
  return Math.max(0, Math.min(100, num));
}

export default function EducationSection() {
  return (
    <SectionStage
      id="education"
      indexLabel="05 · Academic & Credentials"
      title="Education & Certifications"
      subtitle="MCA 85.77% • BCA 80.88% • SSLC 93.2%"
      variant="education"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Academic Progression Timeline */}
        <div className="lg:col-span-7 relative">
          {/* Vertical timeline rail on sm+ */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-5 top-6 bottom-6 w-px bg-[var(--border-strong)]"
          />

          <div className="space-y-4">
            {EDUCATION.map((edu, idx) => {
              const pastel = PASTELS[idx % PASTELS.length];
              const pct = parsePercentage(edu.score);
              const levelTag = getLevelTag(edu.degree, idx);

              return (
                <div key={edu.degree} className="relative sm:pl-14">
                  {/* Timeline node */}
                  <div
                    className={`hidden sm:flex absolute left-0 top-5 h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] shadow-sm ${
                      idx === 0
                        ? 'dark-icon-badge'
                        : 'bg-white/95 dark:bg-zinc-900/90 text-[var(--text-primary)]'
                    }`}
                  >
                    {idx === 0 ? (
                      <GraduationCap className="h-4 w-4" />
                    ) : (
                      <span className="font-mono text-xs font-bold">0{idx + 1}</span>
                    )}
                  </div>

                  <SpotlightCard tilt className={`p-5 ${pastel}`}>
                    <div className="flex flex-col gap-3">
                      {/* Top Meta Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 text-[11px] font-mono font-semibold bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] text-[var(--accent-1)]">
                            <Sparkles className="h-3 w-3" />
                            <span>{levelTag}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--text-secondary)]">
                            <Calendar className="h-3 w-3" />
                            <span>({edu.period})</span>
                          </span>
                        </div>

                        <span className="rounded-lg px-3 py-1 text-xs font-mono font-bold bg-[var(--ink-dark)] text-[var(--ink-on-dark)] shadow-sm">
                          {edu.score}
                        </span>
                      </div>

                      {/* Degree & Institution */}
                      <div>
                        <h3 className="font-display text-base sm:text-[17px] font-bold leading-snug text-[var(--text-primary)]">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                          <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-1)]" />
                          <span>{edu.institution}</span>
                        </p>
                        {edu.highlight && (
                          <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
                            {edu.highlight}
                          </p>
                        )}
                      </div>

                      {/* Subtle Score Bar */}
                      <div className="pt-1">
                        <div className="h-1.5 w-full rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[var(--ink-dark)] transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Technical Certifications */}
        <div className="lg:col-span-5 flex flex-col">
          <SpotlightCard className="p-6 flex-1 pastel-surface-2">
            <div className="h-full flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl dark-icon-badge">
                      <Award className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold leading-tight">
                        Technical Certifications
                      </h3>
                      <p className="text-[11px] font-mono text-[var(--text-muted)]">
                        Verified Core Credentials
                      </p>
                    </div>
                  </div>
                  <span className="rounded-lg px-2.5 py-1 text-[11px] font-mono font-semibold bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)]">
                    {CERTIFICATIONS.length} Earned
                  </span>
                </div>

                <div className="space-y-3.5">
                  {CERTIFICATIONS.map((cert, idx) => (
                    <div
                      key={cert.title}
                      className="rounded-2xl p-4 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] hover:border-[var(--ink-dark)] transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-bold text-sm text-[var(--text-primary)] leading-snug">
                          {cert.title}
                        </h4>
                        <span className="text-[10px] font-mono text-[var(--text-muted)] shrink-0">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">{cert.issuer}</p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {cert.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md px-2 py-0.5 text-[10px] font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                Continuously sharpening UI engineering, full-stack architecture &amp; AI workflows.
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SectionStage>
  );
}

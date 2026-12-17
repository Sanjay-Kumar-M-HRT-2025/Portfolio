import { Award, GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

export default function EducationSection() {
  return (
    <SectionStage
      id="education"
      indexLabel="05 · Academic & Credentials"
      title="Education & Certifications"
      subtitle="MCA 85.77% • BCA 80.88% • SSLC 93.2%"
      variant="education"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Academic Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 content-start">
          {EDUCATION.map((edu, idx) => {
            const pastel = ['pastel-surface-1', 'pastel-surface-2', 'pastel-surface-3', 'pastel-surface-4'][idx % 4];
            return (
              <SpotlightCard key={edu.degree} tilt className={`p-5 flex flex-col justify-between ${pastel}`}>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl dark-icon-badge">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="rounded-lg px-2.5 py-1 text-xs font-mono font-bold bg-[var(--ink-dark)] text-[var(--ink-on-dark)]">
                      {edu.score}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold leading-snug">{edu.degree}</h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">{edu.institution}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5">{edu.highlight}</p>
                </div>
                <p className="mt-3 pt-2.5 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
                  {edu.period}
                </p>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="lg:col-span-5 flex flex-col">
          <SpotlightCard className="p-6 flex-1 flex flex-col justify-between pastel-surface-2">
            <div>
              <div className="flex items-center gap-2 mb-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl dark-icon-badge">
                  <Award className="h-4 w-4" />
                </span>
                <h3 className="font-display text-lg font-bold">Technical Certifications</h3>
              </div>

              <div className="space-y-3.5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-2xl p-4 bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] hover:border-[var(--ink-dark)] transition-colors"
                  >
                    <h4 className="font-bold text-sm text-[var(--text-primary)]">{cert.title}</h4>
                    <p className="text-xs text-[var(--text-muted)] mt-1">{cert.issuer}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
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

            <div className="mt-5 pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              Continuously sharpening UI engineering, full-stack architecture &amp; AI workflows.
            </div>
          </SpotlightCard>
        </div>
      </div>
    </SectionStage>
  );
}

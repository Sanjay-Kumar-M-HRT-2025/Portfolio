import { useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  Globe,
  Layers,
  MapPin,
  Palette,
  Phone,
  Sparkles,
  UserCheck,
  Zap,
} from 'lucide-react';
import { CAPABILITIES, PERSONAL_DETAILS } from '../data/portfolioData';
import SectionStage from './SectionStage';
import SpotlightCard from './SpotlightCard';

const CAPABILITY_ICONS = {
  'multi-repo-frontend': Layers,
  'interactive-tools': Sparkles,
  'theme-architecture': Palette,
  'prototype-to-prod': Zap,
};

export default function AboutSection() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <SectionStage
      id="about"
      indexLabel="01 · Identity & Capabilities"
      title="About SK"
      subtitle="Frontend architecture + MERN execution"
      variant="about"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Left: Engineering Snapshot */}
        <SpotlightCard className="md:col-span-6 xl:col-span-4 p-5 sm:p-6 flex flex-col justify-between pastel-surface-1">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-lg px-2.5 py-1 text-[11px] font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)] font-semibold">
                Engineering Snapshot
              </span>
              <span className="text-[11px] font-mono text-[var(--text-secondary)] font-semibold">
                MCA · 85.77%
              </span>
            </div>

            <h3 className="font-display text-lg sm:text-xl font-bold leading-snug">
              Prototype to multi-repo production — fast, responsive &amp; clean.
            </h3>

            <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
              <li className="flex items-start gap-2">
                <span className="h-2 w-2 rounded-full mt-1.5 shrink-0 bg-[var(--ink-dark)]" />
                <span>Frontend owner across 4 Goldis repositories &amp; BookWedGo CRM.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="h-2 w-2 rounded-full mt-1.5 shrink-0 bg-[var(--ink-dark)]" />
                <span>Built Design Image Editor, Data Comparison &amp; DRC Reports.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="h-2 w-2 rounded-full mt-1.5 shrink-0 bg-[var(--ink-dark)]" />
                <span>Full-stack delivery with React, Node.js, Express &amp; MongoDB.</span>
              </li>
            </ul>
          </div>

          <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
            {['React.js', 'Vite', 'MERN', 'Canvas UI', 'Multi-Theme'].map((tag) => (
              <span
                key={tag}
                className="rounded-lg px-2.5 py-1 text-[11px] font-mono bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </SpotlightCard>

        {/* Center: 2x2 Capabilities Matrix */}
        <div className="md:col-span-6 xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = CAPABILITY_ICONS[cap.id] || Layers;
            const pastel = ['pastel-surface-2', 'pastel-surface-3', 'pastel-surface-4', 'pastel-surface-1'][idx % 4];
            return (
              <SpotlightCard key={cap.id} tilt className={`p-4 sm:p-5 flex flex-col justify-between ${pastel}`}>
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl dark-icon-badge">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-[var(--text-secondary)]">
                      {cap.metric}
                    </span>
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold">{cap.title}</h4>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Right: Personal Details Card */}
        <SpotlightCard className="md:col-span-12 xl:col-span-3 p-5 sm:p-6 flex flex-col justify-between pastel-surface-3">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg dark-icon-badge">
                  <UserCheck className="h-3.5 w-3.5" />
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold">Personal Details</h3>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--ink-dark)] text-[var(--ink-on-dark)]">
                Verified
              </span>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)]">Name</span>
                <span className="font-bold">{PERSONAL_DETAILS.fullName}</span>
              </div>

              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)] flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" /> DOB
                </span>
                <span className="font-mono text-xs font-semibold">{PERSONAL_DETAILS.dob}</span>
              </div>

              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)] flex items-center gap-1">
                  <Phone className="h-3.5 w-3.5" /> Phone
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PERSONAL_DETAILS.phone)}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold hover:underline"
                >
                  <span>{PERSONAL_DETAILS.phone}</span>
                  {copiedField === 'phone' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)] shrink-0">Email</span>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PERSONAL_DETAILS.email)}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold hover:underline truncate"
                >
                  <span className="truncate">{PERSONAL_DETAILS.email}</span>
                  {copiedField === 'email' ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <Copy className="h-3 w-3 shrink-0" />
                  )}
                </button>
              </div>

              <div className="flex items-start justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
                <span className="text-[var(--text-secondary)] flex items-center gap-1 shrink-0">
                  <MapPin className="h-3.5 w-3.5" /> City
                </span>
                <span className="text-right text-xs font-medium">Tirupur, Tamil Nadu</span>
              </div>

              <div className="pt-0.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-secondary)] flex items-center gap-1 mb-1.5 font-semibold">
                  <Globe className="h-3 w-3" /> Languages
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PERSONAL_DETAILS.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="rounded-lg px-2 py-0.5 text-[11px] bg-white/85 dark:bg-zinc-900/75 border border-[var(--border-subtle)] font-semibold"
                    >
                      {lang.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </SectionStage>
  );
}

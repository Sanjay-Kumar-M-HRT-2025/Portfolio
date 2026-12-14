import {
  Award,
  Briefcase,
  Code2,
  Cpu,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Send,
  Sparkles,
  Terminal,
  UserCheck,
} from 'lucide-react';

export default function SectionMotionArt({ variant, compact = false }) {
  if (variant === 'skills') {
    return compact ? (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl dark-icon-badge animate-float-bob">
        <Terminal className="h-4 w-4" />
      </span>
    ) : (
      <div className="w-full max-w-lg rounded-2xl overflow-hidden border-[1.5px] border-[var(--border-strong)] bg-zinc-950 shadow-md">
        <div className="relative aspect-[16/9]">
          <img
            src="/images/landing-code.gif"
            alt="SK Technical Tools coding GIF"
            className="h-full w-full object-cover"
          />
          <span className="absolute top-3 left-3 rounded-lg px-2.5 py-1 text-[10px] font-mono font-bold bg-[var(--ink-dark)]/90 text-[var(--icon-accent)] border border-white/15">
            DEV TOOLS · LIVE GIF
          </span>
        </div>
        <div className="bg-[var(--ink-dark)] text-[var(--ink-on-dark)] px-4 py-3 text-left">
          <p className="font-display text-xs sm:text-sm font-bold text-amber-300">
            &ldquo;When Vite hot-reloads in 40ms vs waiting 3 mins for a legacy build...&rdquo;
          </p>
          <p className="text-[11px] font-mono opacity-75 mt-0.5">
            React • Vite • Node • MongoDB • Git • AI Tools
          </p>
        </div>
      </div>
    );
  }

  if (compact) {
    const IconMap = {
      about: UserCheck,
      experience: Briefcase,
      projects: Layers,
      education: GraduationCap,
      contact: Mail,
    };
    const Icon = IconMap[variant] || Sparkles;
    return (
      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl dark-icon-badge animate-float-bob">
        <Icon className="h-4 w-4" />
      </span>
    );
  }

  switch (variant) {
    case 'about':
      return (
        <div className="w-full max-w-lg rounded-2xl overflow-hidden border-[1.5px] border-[var(--border-strong)] bg-white/90 dark:bg-zinc-900/90 shadow-md">
          <div className="p-5 pastel-surface-1 flex items-center justify-between gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center shrink-0">
              <span className="absolute inset-0 rounded-2xl bg-[var(--accent-1)]/25 animate-pulse-ring" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl dark-icon-badge animate-float-bob">
                <UserCheck className="h-6 w-6" />
              </span>
            </div>
            <div className="text-left flex-1 space-y-1.5">
              <div className="flex flex-wrap gap-1.5">
                {['SK', 'MCA 85.77%', 'Tirupur'].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-md px-2 py-0.5 text-[10px] font-mono font-bold bg-[var(--ink-dark)] text-[var(--ink-on-dark)]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                Who is the dev behind 4 production repos &amp; multi-theme UI?
              </p>
            </div>
          </div>
          <div className="bg-[var(--ink-dark)] text-[var(--ink-on-dark)] px-4 py-3 text-left">
            <p className="font-display text-xs sm:text-sm font-bold text-amber-300">
              &ldquo;HR: Tell me about yourself in 10 seconds. SK: Hover here!&rdquo;
            </p>
          </div>
        </div>
      );

    case 'experience':
      return (
        <div className="w-full max-w-lg rounded-2xl overflow-hidden border-[1.5px] border-[var(--border-strong)] bg-white/90 dark:bg-zinc-900/90 shadow-md">
          <div className="p-5 pastel-surface-2 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-mono font-bold">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg dark-icon-badge">
                  <FolderGit2 className="h-3.5 w-3.5" />
                </span>
                4-Repo Enterprise Sync · Hyperready
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 animate-ping" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['Admin', 'Studio', 'Bank', 'Sales'].map((repo, idx) => (
                <div
                  key={repo}
                  className="rounded-xl p-2 text-center bg-white/90 dark:bg-zinc-900/90 border border-[var(--border-subtle)] animate-float-bob"
                  style={{ animationDelay: `${idx * 0.25}s` }}
                >
                  <span className="block text-[10px] font-mono font-bold">{repo}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
              <Code2 className="h-3.5 w-3.5" />
              <span className="inline-block animate-packet">━━●━━</span>
              <span>Goldis &amp; BookWedGo CRM</span>
            </div>
          </div>
          <div className="bg-[var(--ink-dark)] text-[var(--ink-on-dark)] px-4 py-3 text-left">
            <p className="font-display text-xs sm:text-sm font-bold text-amber-300">
              &ldquo;1 Frontend Dev handling 4 repos like: Ithu namma area!&rdquo;
            </p>
          </div>
        </div>
      );

    case 'projects':
      return (
        <div className="w-full max-w-lg rounded-2xl overflow-hidden border-[1.5px] border-[var(--border-strong)] bg-white/90 dark:bg-zinc-900/90 shadow-md">
          <div className="p-5 pastel-surface-3 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[10px] font-mono font-bold">6 Shipped Production &amp; Full-Stack Builds</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Goldis ERP', icon: Layers },
                { label: 'BookWedGo', icon: Terminal },
                { label: 'MERN Apps', icon: Cpu },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl p-3 bg-white/90 dark:bg-zinc-900/90 border border-[var(--border-subtle)] flex flex-col items-center gap-1.5 animate-float-bob"
                    style={{ animationDelay: `${i * 0.3}s` }}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg dark-icon-badge">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11px] font-mono font-semibold">{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-[var(--ink-dark)] text-[var(--ink-on-dark)] px-4 py-3 text-left">
            <p className="font-display text-xs sm:text-sm font-bold text-amber-300">
              &ldquo;Client: Show prototype first! SK: Prototype-um ready, Production-um ready!&rdquo;
            </p>
          </div>
        </div>
      );

    case 'education':
      return (
        <div className="w-full max-w-lg rounded-2xl overflow-hidden border-[1.5px] border-[var(--border-strong)] bg-white/90 dark:bg-zinc-900/90 shadow-md">
          <div className="p-5 pastel-surface-4 flex items-center justify-between gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center shrink-0">
              <span className="absolute inset-0 rounded-2xl bg-sky-400/25 animate-pulse-ring" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl dark-icon-badge animate-float-bob">
                <GraduationCap className="h-6 w-6" />
              </span>
            </div>
            <div className="flex-1 text-left space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span>MCA · RVS Coimbatore</span>
                <span>85.77%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-white/80 dark:bg-zinc-800 overflow-hidden">
                <div className="h-full w-[86%] rounded-full bg-[var(--ink-dark)] animate-pulse" />
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)]">
                <Award className="h-3.5 w-3.5 shrink-0" />
                <span>BCA 80.88% • SSLC 93.2% • Digilabs &amp; Django</span>
              </div>
            </div>
          </div>
          <div className="bg-[var(--ink-dark)] text-[var(--ink-on-dark)] px-4 py-3 text-left">
            <p className="font-display text-xs sm:text-sm font-bold text-amber-300">
              &ldquo;Marks-um iruku, Production code-um iruku — Double Dhamaka!&rdquo;
            </p>
          </div>
        </div>
      );

    case 'contact':
    default:
      return (
        <div className="w-full max-w-lg rounded-2xl overflow-hidden border-[1.5px] border-[var(--border-strong)] bg-white/90 dark:bg-zinc-900/90 shadow-md">
          <div className="p-5 pastel-surface-1 flex items-center justify-between gap-4">
            <div className="relative flex h-16 w-16 items-center justify-center shrink-0">
              <span className="absolute inset-0 rounded-2xl bg-emerald-400/25 animate-pulse-ring" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl dark-icon-badge animate-float-bob">
                <Send className="h-6 w-6" />
              </span>
            </div>
            <div className="flex-1 text-left space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[10px] font-mono bg-[var(--ink-dark)] text-[var(--ink-on-dark)]">
                ● Ready to Collaborate
              </span>
              <p className="text-xs font-bold">Email, Phone &amp; 6 Role Résumés</p>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">
                Tirupur / Coimbatore · Immediate Reach
              </p>
            </div>
          </div>
          <div className="bg-[var(--ink-dark)] text-[var(--ink-on-dark)] px-4 py-3 text-left">
            <p className="font-display text-xs sm:text-sm font-bold text-amber-300">
              &ldquo;Offer letter ready-ah? Hover panni direct message anupunga!&rdquo;
            </p>
          </div>
        </div>
      );
  }
}

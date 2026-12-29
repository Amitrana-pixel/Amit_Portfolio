import { PORTFOLIO_DATA } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentCyan">05 // CAREER</span>
          <h2 className="section-heading text-3xl sm:text-5xl">EXPERIENCE</h2>
          <p className="text-sm text-textSecondary">Verified internships in Artificial Intelligence and Data Science.</p>
        </div>

        <div className="relative pl-6 border-l-2 border-white/10 space-y-6">
          {PORTFOLIO_DATA.experience.map((exp) => (
            <article key={`${exp.organization}-${exp.role}`} className="relative glass-card p-6 sm:p-8">
              <span className="absolute -left-[32px] top-8 w-4 h-4 rounded-full bg-gradient-to-br from-accentPurple to-accentCyan ring-4 ring-obsidian" />
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md text-[10px] font-tech font-bold uppercase tracking-widest bg-accentPurple/15 border border-accentPurple/40 text-accentPurple mb-2">
                    {exp.type}
                  </span>
                  <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-white">{exp.role}</h3>
                  <p className="text-sm sm:text-base font-tech font-semibold text-accentCyan mt-1">
                    {exp.organization} · {exp.location}
                  </p>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-white/90 shrink-0">
                  {exp.duration}
                </span>
              </div>
              <p className="text-sm text-textSecondary leading-relaxed mt-3">{exp.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {exp.skills.map((s) => (
                  <span key={s} className="px-3 py-1 rounded-lg text-xs font-medium bg-obsidian border border-white/10 text-textPrimary">
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

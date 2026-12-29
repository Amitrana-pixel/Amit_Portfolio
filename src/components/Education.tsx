import { PORTFOLIO_DATA } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-3 mb-10">
          <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentPurple">06 // ACADEMICS</span>
          <h2 className="section-heading text-3xl sm:text-5xl">EDUCATION</h2>
        </div>

        <div className="relative pl-6 border-l-2 border-white/10 space-y-6">
          {PORTFOLIO_DATA.education.map((edu) => (
            <article key={edu.institution} className="relative glass-card p-6 sm:p-8">
              <span className="absolute -left-[32px] top-8 w-4 h-4 rounded-full bg-gradient-to-br from-accentPurple to-accentCyan ring-4 ring-obsidian" />
              <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-accentPurple/15 border border-accentPurple/40 text-accentPurple mb-3">
                {edu.duration}
              </span>
              <h3 className="font-display font-extrabold uppercase text-xl sm:text-2xl text-white leading-snug">{edu.degree}</h3>
              <p className="text-sm sm:text-base font-tech font-semibold text-accentCyan mt-1">{edu.institution}</p>
              <div className="pt-5 mt-5 border-t border-white/10">
                <p className="text-[11px] font-tech font-bold uppercase tracking-[0.16em] text-textSecondary mb-2.5">Relevant Coursework</p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((c) => (
                    <span key={c} className="px-3 py-1.5 rounded-lg text-xs bg-obsidian border border-white/10 text-textPrimary">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

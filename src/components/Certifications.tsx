import { Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="left" className="space-y-3 mb-12">
          <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentCyan">07 // CREDENTIALS</span>
          <h2 className="section-heading text-3xl sm:text-5xl">
            LICENSES &amp; <span className="gradient-text-animated">CERTIFICATIONS</span>
          </h2>
          <p className="text-sm text-textSecondary">
            {PORTFOLIO_DATA.certifications.length} verified credentials across ISRO, Oracle, Microsoft, Deloitte (Forage), GeeksforGeeks, and Simplilearn.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_DATA.certifications.map((cert, i) => {
            const dir = i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'zoom';
            return (
              <ScrollReveal key={cert.title} direction={dir} delay={(i % 3) * 0.08}>
                <article className="glass-card p-5 flex flex-col justify-between gap-4 h-full">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${cert.accent}`}>
                        <Award className="w-5 h-5" />
                      </span>
                      <span className="text-[10px] font-mono text-textSecondary bg-obsidian px-2.5 py-1 rounded-lg border border-white/10">
                        {cert.issued}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display font-bold uppercase text-[15px] leading-snug text-white">{cert.title}</h3>
                      <p className="text-xs font-tech font-semibold text-accentCyan mt-1">{cert.provider}</p>
                    </div>
                  </div>
                  <div className="space-y-2.5 pt-3 border-t border-white/10">
                    {cert.credentialId && (
                      <p className="text-[11px] font-mono text-textSecondary truncate">
                        ID: <span className="text-white/90">{cert.credentialId}</span>
                      </p>
                    )}
                    {cert.skills.length > 0 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {cert.skills.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded-md text-[10px] bg-obsidian border border-white/10 text-textSecondary">
                            {s}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[10px] uppercase tracking-wider text-textSecondary font-tech font-semibold">
                        Verified Credential
                      </span>
                    )}
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
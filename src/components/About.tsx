import { PORTFOLIO_DATA } from '../data/portfolio';

export function About() {
  const { profile, projects, experience, certifications } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
       {/* Seamless 4-sided feathered portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-start">
          <div className="portrait-frame w-full max-w-md">
            <img
              src={profile.profileImage}
              alt={`${profile.fullName} — ${profile.role}`}
              className="w-full h-auto object-cover object-top aspect-[3/4] select-none pointer-events-none brightness-95 contrast-[1.03]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentCyan">01 // PROFILE</span>
            <h2 className="section-heading text-3xl sm:text-5xl">
              ABOUT <span className="gradient-text-animated">ME</span>
            </h2>
            <p className="font-tech font-semibold uppercase text-sm sm:text-base tracking-wide text-white/80">
              Curious Mind. Intelligent Solutions.
            </p>
          </div>

          <div className="space-y-4 text-textSecondary text-sm sm:text-[15.5px] leading-relaxed">
            {profile.summaryParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            <div className="glass-card p-4 rounded-2xl">
              <p className="font-display font-extrabold text-3xl gradient-text-animated">{projects.length}</p>
              <p className="text-[11px] font-tech uppercase tracking-wider text-textSecondary mt-1">AI Projects</p>
            </div>
            <div className="glass-card p-4 rounded-2xl">
              <p className="font-display font-extrabold text-3xl text-white">{experience.length}</p>
              <p className="text-[11px] font-tech uppercase tracking-wider text-textSecondary mt-1">Internships</p>
            </div>
            <div className="glass-card p-4 rounded-2xl">
              <p className="font-display font-extrabold text-3xl text-accentCyan">{certifications.length}</p>
              <p className="text-[11px] font-tech uppercase tracking-wider text-textSecondary mt-1">Certifications</p>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}

import { PORTFOLIO_DATA } from '../data/portfolio';

export function Footer() {
  const { profile } = PORTFOLIO_DATA;
  return (
    <footer className="relative z-10 border-t border-white/10 py-8 px-4 sm:px-6 lg:px-8 mt-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-textSecondary">
        <div className="flex items-center gap-2.5">
          <span className="font-display font-extrabold uppercase tracking-wider text-white">{profile.fullName}</span>
          <span>·</span>
          <span>{profile.role}</span>
          <span>·</span>
          <span>{profile.location}</span>
        </div>
        <div className="flex items-center gap-4">
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">GitHub</a>
          <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
          <a href={`mailto:${profile.email}`} className="hover:text-white">Email</a>
        </div>
      </div>
    </footer>
  );
}

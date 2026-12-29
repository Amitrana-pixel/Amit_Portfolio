import { useEffect } from 'react';
import { CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div onClick={onClose} className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface border border-white/15 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-xl bg-obsidian/90 border border-white/15 text-white hover:border-accentPurple/60 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-3xl bg-obsidian">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 space-y-1">
            <span className="text-[11px] font-tech font-bold uppercase tracking-[0.16em] text-accentCyan">
              {project.index} // {project.category}
            </span>
            <h3 className="font-display font-extrabold uppercase text-2xl sm:text-3xl text-white">{project.title}</h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <p className="text-sm sm:text-[15px] text-textPrimary/90 leading-relaxed">{project.description}</p>
          <div>
            <h4 className="text-[11px] font-tech font-bold uppercase tracking-[0.16em] text-textSecondary mb-2.5">Key Features</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-textSecondary bg-card border border-white/5 rounded-xl p-3">
                  <CheckCircle2 className="w-4 h-4 text-accentCyan shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[11px] font-tech font-bold uppercase tracking-[0.16em] text-textSecondary mb-2">Implementation</h4>
            <p className="text-sm text-textSecondary leading-relaxed p-4 rounded-xl bg-obsidian border border-white/10">{project.implementation}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.05] border border-white/10 text-white">
                {t}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-tech font-bold uppercase text-xs text-white bg-gradient-to-r from-accentPurple via-accentBlue to-accentCyan hover:brightness-110"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-tech font-bold uppercase text-xs text-white bg-white/5 border border-white/15 hover:bg-white/10"
            >
              <Github className="w-4 h-4" />
              GitHub Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

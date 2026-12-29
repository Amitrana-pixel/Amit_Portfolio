import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA, type Project } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

export function Projects({ onSelectProject }: { onSelectProject: (p: Project) => void }) {
  const [filter, setFilter] = useState('All');
  const groups = ['All', 'RAG & LLMs', 'Agentic', 'NLP & DL'];
  const list = filter === 'All' ? PORTFOLIO_DATA.projects : PORTFOLIO_DATA.projects.filter((p) => p.filterGroup === filter);

  return (
    <section id="projects" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <ScrollReveal direction="left" className="space-y-3 max-w-2xl">
            <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentPurple">04 // SELECTED WORK</span>
            <h2 className="section-heading text-3xl sm:text-5xl">
              FEATURED <span className="gradient-text-animated">PROJECTS</span>
            </h2>
            <p className="text-sm sm:text-[15px] text-textSecondary">
              Click any project card to inspect architecture, key features, stack, and live demo links.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right" className="flex flex-wrap gap-2">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setFilter(g)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-tech font-bold uppercase tracking-wider border transition-all ${
                  filter === g
                    ? 'bg-gradient-to-r from-accentPurple/30 to-accentCyan/25 border-accentPurple/65 text-white'
                    : 'bg-card border-white/10 text-textSecondary hover:text-white'
                }`}
              >
                {g}
              </button>
            ))}
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {list.map((proj, i) => (
            <ScrollReveal
              key={proj.id}
              direction={i % 2 === 0 ? 'left' : 'right'}
              delay={(i % 3) * 0.08}
              className={`md:col-span-1 ${filter === 'All' ? proj.span : 'lg:col-span-3'}`}
            >
              <article
                onClick={() => onSelectProject(proj)}
                className="glass-card group cursor-pointer overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="relative overflow-hidden aspect-[16/9] bg-obsidian">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/15 to-transparent" />
                    <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-obsidian/85 border border-white/15 font-mono text-[11px] font-bold text-accentCyan">
                        {proj.index}
                      </span>
                      {proj.highlight && (
                        <span className="px-2.5 py-1 rounded-lg bg-accentPurple/30 border border-accentPurple/45 text-[10px] font-tech font-bold uppercase text-white">
                          {proj.highlight}
                        </span>
                      )}
                    </div>
                    {proj.liveDemo && (
                      <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-obsidian/85 border border-emerald-400/40 text-[10px] font-tech font-bold uppercase text-emerald-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live
                      </span>
                    )}
                  </div>

                  <div className="p-6 space-y-2.5">
                    <p className="text-[11px] font-tech font-bold uppercase tracking-[0.14em] text-accentCyan">{proj.category}</p>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display font-extrabold uppercase text-xl text-white group-hover:text-accentCyan transition-colors">
                        {proj.title}
                      </h3>
                      <span className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-accentPurple/60 flex items-center justify-center shrink-0 text-textSecondary group-hover:text-white">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="text-sm text-textSecondary leading-relaxed line-clamp-3">{proj.description}</p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-1 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.slice(0, 5).map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-md text-[11px] bg-white/[0.04] border border-white/10 text-textSecondary">
                        {t}
                      </span>
                    ))}
                    {proj.tech.length > 5 && (
                      <span className="px-2 py-1 text-[11px] font-bold text-accentPurple">+{proj.tech.length - 5}</span>
                    )}
                  </div>
                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-tech font-bold uppercase tracking-wider">
                    <span className="text-white group-hover:text-accentCyan transition-colors">Inspect Details</span>
                    {proj.liveDemo ? (
                      <a
                        href={proj.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 text-accentCyan hover:underline"
                      >
                        Live Demo <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-textSecondary">Modal</span>
                    )}
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
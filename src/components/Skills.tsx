import { useState } from 'react';
import { Boxes, Code2, Cpu, Layers, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const ICON_MAP: Record<string, typeof Cpu> = {
  cpu: Cpu,
  'code-2': Code2,
  layers: Layers,
  boxes: Boxes,
  wrench: Wrench,
};

export function Skills() {
  const [active, setActive] = useState('All');
  const categories = ['All', ...PORTFOLIO_DATA.skills.map((s) => s.category)];
  const list = active === 'All' ? PORTFOLIO_DATA.skills : PORTFOLIO_DATA.skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentCyan">03 // STACK</span>
            <h2 className="section-heading text-3xl sm:text-5xl">
              TECHNICAL <span className="gradient-text-animated">SKILLS</span>
            </h2>
            <p className="text-sm text-textSecondary">
              Curated core skills across Machine Learning, Generative AI, Agentic Systems, RAG, LLMs, Deep Learning, and Data Engineering.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActive(cat)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-tech font-bold uppercase tracking-wider border transition-all ${
                  active === cat
                    ? 'bg-gradient-to-r from-accentPurple/30 to-accentCyan/25 border-accentPurple/65 text-white'
                    : 'bg-card border-white/10 text-textSecondary hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((group) => {
            const Icon = ICON_MAP[group.icon] ?? Cpu;
            return (
              <article key={group.category} className={`glass-card p-6 ${active === 'All' ? group.span : 'lg:col-span-3'}`}>
                <div className="flex items-center gap-3 mb-5">
                  <span className={`w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center ${group.color}`}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">{group.category}</h3>
                    <p className="text-[11px] text-textSecondary">{group.items.length} skills</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="px-3 py-1.5 rounded-lg text-xs font-medium bg-obsidian border border-white/10 text-textPrimary hover:border-accentCyan/55 transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { BrainCircuit, Database, FileSearch, MessageSquareCode, Network, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { ScrollReveal } from './ScrollReveal';

const ICON_MAP: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  database: Database,
  network: Network,
  'message-square-code': MessageSquareCode,
  'brain-circuit': BrainCircuit,
  'file-search': FileSearch,
};

export function Capabilities() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal direction="left" className="max-w-3xl space-y-3 mb-12">
          <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentPurple">02 // CAPABILITIES</span>
          <h2 className="section-heading text-3xl sm:text-5xl">
            WHAT I <span className="gradient-text-animated">BUILD</span>
          </h2>
          <p className="text-sm sm:text-base text-textSecondary">
            Turning complex AI technologies into practical, deployable applications.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PORTFOLIO_DATA.capabilities.map((cap, i) => {
            const Icon = ICON_MAP[cap.icon] ?? Sparkles;
            const dir = i % 3 === 0 ? 'left' : i % 3 === 2 ? 'right' : 'zoom';
            return (
              <ScrollReveal key={cap.title} direction={dir} delay={(i % 3) * 0.08}>
                <article className="glass-card p-6 h-full">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${cap.accent} border border-white/10 flex items-center justify-center mb-5`}>
                    <Icon className={`w-5 h-5 ${cap.iconColor}`} />
                  </div>
                  <h3 className="font-display font-bold uppercase text-base text-white mb-2 tracking-wide">{cap.title}</h3>
                  <p className="text-sm text-textSecondary leading-relaxed">{cap.description}</p>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
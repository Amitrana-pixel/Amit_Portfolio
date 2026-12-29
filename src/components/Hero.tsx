import { motion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Send, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { NeuralSphere } from './NeuralSphere';

export function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const { profile, orbitSkills } = PORTFOLIO_DATA;

  return (
    <section id="home" className="min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        <div className="lg:col-span-7 space-y-5 text-left">
         <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/[0.05] border border-accentCyan/50 shadow-[0_0_24px_rgba(34,211,238,0.18)] backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accentCyan opacity-80" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accentCyan shadow-[0_0_10px_#22D3EE]" />
            </span>
            <span className="text-sm sm:text-base lg:text-lg font-display font-extrabold tracking-[0.18em] uppercase text-white">
              {profile.role}
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="space-y-2"
          >
            <h1 className="font-display font-extrabold uppercase text-5xl sm:text-6xl lg:text-[74px] leading-[0.95] tracking-[-0.03em] text-white">
              {profile.firstName} <span className="gradient-text-animated">{profile.lastName}</span>
            </h1>
            <p className="font-tech font-bold uppercase text-lg sm:text-2xl tracking-wide text-textPrimary/90 pt-1">
              {profile.heroHeadline}
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="text-sm sm:text-base text-textSecondary leading-relaxed max-w-xl"
          >
            {profile.heroIntro}
          </motion.p>

          <p className="text-xs sm:text-sm font-tech font-semibold text-accentCyan tracking-wide flex items-center gap-2 uppercase">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{profile.tagline}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-tech font-bold uppercase tracking-wider text-xs sm:text-sm text-white bg-gradient-to-r from-accentPurple via-accentBlue to-accentCyan shadow-lg hover:brightness-110 transition-all"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-tech font-bold uppercase tracking-wider text-xs sm:text-sm text-white bg-card border border-white/15 hover:border-accentPurple/60 transition-all"
            >
              <span>Let's Connect</span>
              <Send className="w-4 h-4 text-accentCyan" />
            </a>
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-tech font-semibold uppercase tracking-wider text-xs sm:text-sm text-textSecondary hover:text-white border border-white/10 hover:border-white/25 bg-white/[0.03] transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-3 text-sm text-textSecondary">
            <div className="flex items-center gap-2.5">
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center hover:text-white hover:border-accentBlue/70 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center hover:text-white hover:border-accentPurple/70 transition-all">
                <Github className="w-4 h-4" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label="Email" className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center hover:text-white hover:border-accentCyan/70 transition-all">
                <Mail className="w-4 h-4" />
              </a>
            </div>
            <span className="h-5 w-px bg-white/15 hidden sm:block" />
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-textSecondary">
              <MapPin className="w-3.5 h-3.5 text-accentPurple" />
              {profile.location}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
            <div className="absolute inset-2 rounded-full border border-accentPurple/25 orbit-spin pointer-events-none">
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accentPurple shadow-[0_0_18px_#A855F7]" />
            </div>
            <div className="absolute inset-10 rounded-full border border-dashed border-accentCyan/25 orbit-spin-rev pointer-events-none">
              <span className="absolute bottom-2 right-6 w-2 h-2 rounded-full bg-accentCyan shadow-[0_0_14px_#22D3EE]" />
            </div>
            <NeuralSphere />
            {orbitSkills.map((skill) => (
              <div
                key={skill.label}
                style={{ animationDelay: skill.delay }}
                className={`orbit-badge absolute z-20 px-3 py-1.5 rounded-xl bg-surface/90 backdrop-blur-md border ${skill.border} flex items-center gap-1.5 text-[11px] font-tech font-bold uppercase tracking-wider text-white whitespace-nowrap shadow-xl ${skill.position}`}
              >
                <span className={`w-2 h-2 rounded-full ${skill.color}`} />
                {skill.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

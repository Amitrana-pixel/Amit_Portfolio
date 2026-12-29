import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl px-4 sm:px-5 py-2.5 flex items-center justify-between gap-3 backdrop-blur-xl transition-all duration-300 border ${
          scrolled
            ? 'bg-obsidian/95 border-accentPurple/30 shadow-2xl'
            : 'bg-surface/75 border-white/10 shadow-xl'
        }`}
      >
        <a href="#home" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-accentPurple via-accentBlue to-accentCyan p-[1.5px] group-hover:scale-105 transition-transform shrink-0">
            <img
            src="/images/logo-a.png"
            alt="Amit Kumar Logo"
            className="w-10 h-10 rounded-xl object-cover group-hover:scale-105 transition-transform shrink-0 shadow-[0_0_16px_rgba(34,211,238,0.28)]"
          />
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <span className="font-display font-extrabold text-xs uppercase tracking-wider text-white">
              {PORTFOLIO_DATA.profile.fullName}
            </span>
            <span className="text-[10px] tracking-widest uppercase text-accentCyan mt-0.5 font-medium">
              {PORTFOLIO_DATA.profile.role}
            </span>
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-5 text-[12px] font-tech font-semibold uppercase tracking-wider">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative transition-colors ${
                active === item.id ? 'text-white' : 'text-textSecondary hover:text-white'
              }`}
            >
              {item.label}
              {active === item.id && (
                <span className="absolute left-0 right-0 -bottom-1 h-0.5 bg-gradient-to-r from-accentPurple to-accentCyan rounded-full" />
              )}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-tech font-bold uppercase tracking-wider text-white bg-gradient-to-r from-accentPurple via-accentBlue to-accentCyan hover:brightness-110 shadow-lg"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="lg:hidden w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden pointer-events-auto max-w-6xl mx-auto mt-2 rounded-2xl bg-obsidian/95 backdrop-blur-xl border border-white/10 p-4 grid grid-cols-2 gap-1.5 text-xs font-tech font-bold uppercase tracking-wider">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2.5 rounded-xl text-textSecondary hover:text-white hover:bg-white/5"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

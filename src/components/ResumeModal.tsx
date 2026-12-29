import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function ResumeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  const { profile, experience, education, certifications, projects } = PORTFOLIO_DATA;

  const buildHTML = () => `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>${profile.fullName} - Resume</title><style>body{font-family:Inter,Arial,sans-serif;max-width:820px;margin:32px auto;padding:0 24px;color:#111827;line-height:1.5}h1{margin:0;font-size:30px;text-transform:uppercase}h2{font-size:13px;text-transform:uppercase;letter-spacing:.12em;color:#4f46e5;border-bottom:1px solid #e5e7eb;padding-bottom:4px;margin-top:22px}p,li{font-size:13px}</style></head><body><h1>${profile.fullName}</h1><p><strong>${profile.role}</strong><br>${profile.location} | ${profile.email} | <a href="${profile.linkedinUrl}">LinkedIn</a> | <a href="${profile.githubUrl}">GitHub</a></p><h2>Experience</h2><ul>${experience.map((e) => `<li><strong>${e.role}</strong> — ${e.organization} (${e.duration})</li>`).join('')}</ul><h2>Projects</h2><ul>${projects.map((p) => `<li><strong>${p.title}</strong>: ${p.description}</li>`).join('')}</ul><h2>Education</h2>${education.map((e) => `<p><strong>${e.degree}</strong> — ${e.institution} (${e.duration})</p>`).join('')}<h2>Certifications</h2><ul>${certifications.map((c) => `<li><strong>${c.title}</strong> — ${c.provider} (${c.issued})</li>`).join('')}</ul></body></html>`;

  const handleDownload = () => {
    const blob = new Blob([buildHTML()], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Amit-Kumar-AI-Data-Engineer-Resume.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    const w = window.open('', '_blank', 'width=850,height=900');
    if (w) { w.document.write(buildHTML()); w.document.close(); w.focus(); w.print(); }
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
      <div onClick={(e) => e.stopPropagation()} className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-surface border border-white/15 p-6 sm:p-8">
        <div className="flex items-start justify-between pb-5 border-b border-white/10">
          <div>
            <span className="text-[10px] font-tech font-bold uppercase tracking-[0.22em] text-accentCyan">Verified Summary</span>
            <h3 className="font-display font-extrabold uppercase text-2xl text-white mt-1">{profile.fullName} — RESUME</h3>
          </div>
          <button type="button" onClick={onClose} className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="py-5 space-y-4 text-sm text-textSecondary">
          <p className="text-white font-tech font-bold uppercase">{profile.role} · {profile.location}</p>
          <div>
            <h4 className="text-xs font-tech font-bold uppercase text-accentCyan mb-1">Experience</h4>
            {experience.map((e) => <p key={e.organization} className="text-white text-xs">{e.role} — {e.organization} ({e.duration})</p>)}
          </div>
          <div>
            <h4 className="text-xs font-tech font-bold uppercase text-accentCyan mb-1">Education</h4>
            {education.map((e) => <p key={e.institution} className="text-white text-xs">{e.degree} — {e.institution}</p>)}
          </div>
          <div>
            <h4 className="text-xs font-tech font-bold uppercase text-accentCyan mb-1">Certifications ({certifications.length})</h4>
            {certifications.map((c) => <p key={c.title} className="text-xs">{c.title} — {c.provider}</p>)}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
          <button type="button" onClick={handleDownload} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-tech font-bold uppercase text-xs text-white bg-gradient-to-r from-accentPurple via-accentBlue to-accentCyan">
            <Download className="w-4 h-4" /> Download Resume
          </button>
          <button type="button" onClick={handlePrint} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-tech font-semibold uppercase text-xs text-white bg-white/5 border border-white/15">
            <Printer className="w-4 h-4" /> Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}

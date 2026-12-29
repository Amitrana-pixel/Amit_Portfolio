import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send, Loader2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export function Contact() {
  const { profile } = PORTFOLIO_DATA;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleCopy = () => {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const openGmailDraft = () => {
    const body = `Hi Amit,\n\n${message.trim()}\n\nFrom: ${name.trim()} (${email.trim()})`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      profile.email
    )}&su=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || message.trim().length < 10) {
      setStatus('error');
      setFeedback('Kripya saare fields bharein (message kam se kam 10 characters ka ho).');
      return;
    }

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _subject: `Portfolio Inquiry: ${subject.trim()}`,
          message: message.trim(),
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setStatus('success');
        setFeedback(`Message successfully sent to ${profile.email}!`);
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback('Send karne mein problem aayi. Neeche "Open in Gmail" button try karein.');
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Kripya "Open in Gmail" button use karein.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto rounded-3xl p-[1.5px] bg-gradient-to-br from-accentPurple/50 via-white/10 to-accentCyan/50 shadow-2xl">
        <div className="rounded-[22.5px] bg-surface p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-7 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-tech font-bold uppercase tracking-[0.22em] text-accentCyan">08 // CONNECT</span>
              <h2 className="section-heading text-3xl sm:text-4xl lg:text-[42px]">
                LET'S BUILD <span className="gradient-text-animated">TOGETHER</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-textSecondary leading-relaxed">
                Have an interesting AI or data engineering idea, collaboration, or opportunity? Reach out directly below.
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-card border border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-xl bg-accentPurple/15 border border-accentPurple/35 flex items-center justify-center text-accentPurple shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-tech font-bold uppercase tracking-widest text-textSecondary">Email</p>
                    <a href={`mailto:${profile.email}`} className="text-sm font-medium text-white hover:text-accentCyan truncate block">
                      {profile.email}
                    </a>
                  </div>
                </div>
                <button type="button" onClick={handleCopy} className="px-3 py-1.5 rounded-lg text-xs font-tech font-bold uppercase bg-white/5 hover:bg-white/10 border border-white/10 text-white shrink-0">
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-card border border-white/10 hover:border-accentBlue/60 flex items-center justify-between gap-3 transition-colors group">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-accentBlue/15 border border-accentBlue/35 flex items-center justify-center text-accentBlue shrink-0">
                    <Linkedin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-tech font-bold uppercase tracking-widest text-textSecondary">LinkedIn</p>
                    <p className="text-sm font-medium text-white">amit-kumar-b46ba0306</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-textSecondary group-hover:text-white" />
              </a>

              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="p-4 rounded-2xl bg-card border border-white/10 hover:border-accentCyan/60 flex items-center justify-between gap-3 transition-colors group">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-accentCyan/15 border border-accentCyan/35 flex items-center justify-center text-accentCyan shrink-0">
                    <Github className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[10px] font-tech font-bold uppercase tracking-widest text-textSecondary">GitHub</p>
                    <p className="text-sm font-medium text-white">github.com/Amitrana-pixel</p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-textSecondary group-hover:text-white" />
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-tech font-bold uppercase tracking-wider text-textSecondary mb-1.5">Name *</label>
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Your name" className="w-full px-4 py-3 rounded-xl text-sm bg-obsidian border border-white/15 text-white focus:outline-none focus:border-accentCyan" />
              </div>
              <div>
                <label className="block text-[11px] font-tech font-bold uppercase tracking-wider text-textSecondary mb-1.5">Email *</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl text-sm bg-obsidian border border-white/15 text-white focus:outline-none focus:border-accentCyan" />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-tech font-bold uppercase tracking-wider text-textSecondary mb-1.5">Subject *</label>
              <input value={subject} onChange={(e) => setSubject(e.target.value)} type="text" placeholder="AI / Data Collaboration" className="w-full px-4 py-3 rounded-xl text-sm bg-obsidian border border-white/15 text-white focus:outline-none focus:border-accentCyan" />
            </div>
            <div>
              <label className="block text-[11px] font-tech font-bold uppercase tracking-wider text-textSecondary mb-1.5">Message *</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Tell me about your project..." className="w-full px-4 py-3 rounded-xl text-sm bg-obsidian border border-white/15 text-white focus:outline-none focus:border-accentCyan resize-none" />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-tech font-bold uppercase tracking-wider text-xs sm:text-sm text-white bg-gradient-to-r from-accentPurple via-accentBlue to-accentCyan hover:brightness-110 disabled:opacity-60"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={openGmailDraft}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl font-tech font-semibold uppercase tracking-wider text-xs sm:text-sm text-textSecondary hover:text-white border border-white/15 bg-white/[0.03] transition-colors"
              >
                <Mail className="w-4 h-4 text-accentCyan" />
                <span>Open in Gmail</span>
              </button>
            </div>

            {feedback && (
              <p
                className={`p-3.5 rounded-xl border text-xs flex items-center gap-2 ${
                  status === 'success'
                    ? 'bg-emerald-500/10 border-emerald-400/35 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-400/35 text-rose-300'
                }`}
              >
                {status === 'success' && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
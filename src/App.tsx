import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Capabilities } from './components/Capabilities';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { ProjectModal } from './components/ProjectModal';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { ResumeModal } from './components/ResumeModal';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollReveal } from './components/ScrollReveal';
import type { Project } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-obsidian text-textPrimary overflow-x-clip">
      <ScrollProgress />
      <CustomCursor />
      <div className="fixed inset-0 bg-grid pointer-events-none z-0 opacity-70" />

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main className="relative z-10">
        <Hero onOpenResume={() => setResumeOpen(true)} />

        <ScrollReveal direction="left">
          <About />
        </ScrollReveal>

        <Capabilities />

        <ScrollReveal direction="right">
          <Skills />
        </ScrollReveal>

        <Projects onSelectProject={setSelectedProject} />

        <ScrollReveal direction="left">
          <Experience />
        </ScrollReveal>

        <ScrollReveal direction="right">
          <Education />
        </ScrollReveal>

        <Certifications />

        <ScrollReveal direction="zoom">
          <Contact />
        </ScrollReveal>
      </main>

      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
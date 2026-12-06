import { useState } from 'react';
import type { Certificate, Project } from '@/data/portfolio';
import Navigation from './Navigation';
import Hero from './Hero';
import AboutSection from './AboutSection';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import SkillsSection from './SkillsSection';
import CertificatesSection from './CertificatesSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import Assistant from './Assistant';
import { CertificateDialog, ProjectDialog } from './DetailDialogs';

const PortfolioExperience = () => {
  const [project, setProject] = useState<Project | null>(null);
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection onSelect={setProject} />
        <SkillsSection onSelectProject={setProject} />
        <CertificatesSection onSelect={setCertificate} />
        <ContactSection />
      </main>
      <Footer />
      <ProjectDialog project={project} onClose={() => setProject(null)} />
      <CertificateDialog certificate={certificate} onClose={() => setCertificate(null)} />
      <Assistant />
    </div>
  );
};

export default PortfolioExperience;

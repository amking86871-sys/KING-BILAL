import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedProjectsSection } from './components/FeaturedProjectsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ContactModal } from './components/ContactModal';
import { CVModal } from './components/CVModal';
import { NotificationToast } from './components/NotificationToast';
import { WhatsAppButton } from './components/WhatsAppButton';
import { projectsData } from './data/portfolioData';
import { Project } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const scrollToDedicatedProjects = () => {
    const el = document.getElementById('dedicated-projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/public/assets/aistudio/AM_King_Digital_Marketing_CV_22a44890.png';
    link.download = 'AM_King_Digital_Marketing_CV.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setNotification('AM King Digital Marketing CV downloaded successfully!');
  };

  return (
    <div className="min-h-screen bg-[#070D1F] text-white font-sans selection:bg-blue-500 selection:text-white">
      {/* Navigation */}
      <Navbar
        onOpenHire={() => setContactModalOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Hero Section */}
      <Hero
        onViewWork={scrollToDedicatedProjects}
        onContact={scrollToContact}
      />

      {/* About Section */}
      <AboutSection
        onDownloadCV={handleDownloadCV}
        onPreviewCV={() => setCvModalOpen(true)}
      />

      {/* Services Section */}
      <ServicesSection />

      {/* Featured Projects Section */}
      <FeaturedProjectsSection
        projects={projectsData}
        onViewAllProjects={scrollToDedicatedProjects}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Dedicated Projects Section (Requested by User) */}
      <ProjectsSection
        projects={projectsData}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      {/* Blog Section */}
      <BlogSection />

      {/* Contact Section */}
      <ContactSection onOpenContactModal={() => setContactModalOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Modals & Toasts */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        onSuccess={(msg) => setNotification(msg)}
      />

      <CVModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        onDownload={handleDownloadCV}
      />

      <NotificationToast
        message={notification}
        onClose={() => setNotification(null)}
      />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </div>
  );
}

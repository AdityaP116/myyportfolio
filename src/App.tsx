/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { MethodologySection } from './components/MethodologySection';
import { TechnicalToolkitSection } from './components/TechnicalToolkitSection';
import { CredentialsSection } from './components/CredentialsSection';
import { DraftsSection } from './components/DraftsSection';
import { CallToActionSection } from './components/CallToActionSection';
import { ProjectsIndexView } from './components/ProjectsIndexView';
import { AboutView } from './components/AboutView';
import { NotesView } from './components/NotesView';
import { ArchitectureModal } from './components/ArchitectureModal';
import { ResumeModal } from './components/ResumeModal';
import { NoteReaderModal } from './components/NoteReaderModal';
import { ContactModal } from './components/ContactModal';
import { PORTFOLIO_PROJECTS, ProjectItem, NoteItem } from './data/portfolioData';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Modals state
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState<boolean>(false);
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);
  const [isContactOpen, setIsContactOpen] = useState<boolean>(false);

  // Sync dark mode class on document element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleToggleTheme = () => {
    setIsDarkMode((prev) => !prev);
  };

  const handleNavigate = (tab: string) => {
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-surface font-body-md text-on-surface antialiased min-h-screen flex flex-col selection:bg-primary selection:text-on-primary">
      {/* Fixed Navigation Header */}
      <Navbar
        currentTab={currentTab}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-16 bg-surface">
        {currentTab === 'home' && (
          <div className="flex flex-col w-full">
            {/* 1. Hero with Live Architecture Topology & Terminal Inspector */}
            <HeroSection
              onExploreProjects={() => handleNavigate('projects')}
              onOpenResume={() => setIsResumeOpen(true)}
            />

            {/* 2. Selected Work (GreenPrint, VoteMarg, IntervAI) */}
            <SelectedWorkSection
              projects={PORTFOLIO_PROJECTS}
              onOpenProjectDeepDive={(prj) => setSelectedProject(prj)}
              onNavigateToProjects={() => handleNavigate('projects')}
            />

            {/* 3. Methodology (Beyond making it work) */}
            <MethodologySection />

            {/* 4. Competencies (Technical Toolkit) */}
            <TechnicalToolkitSection />

            {/* 5. Credentials & Active Involvements */}
            <CredentialsSection />

            {/* 6. Drafts & Field Notes */}
            <DraftsSection
              onOpenNote={(note) => setSelectedNote(note)}
              onNavigateToNotes={() => handleNavigate('notes')}
            />

            {/* 7. Call To Action Banner */}
            <CallToActionSection onOpenContact={() => setIsContactOpen(true)} />
          </div>
        )}

        {currentTab === 'projects' && (
          <ProjectsIndexView
            projects={PORTFOLIO_PROJECTS}
            onOpenProjectDeepDive={(prj) => setSelectedProject(prj)}
            onNavigateToNotes={() => handleNavigate('notes')}
          />
        )}

        {currentTab === 'about' && (
          <AboutView
            onNavigateToProjects={() => handleNavigate('projects')}
            onOpenResume={() => setIsResumeOpen(true)}
            onOpenContact={() => setIsContactOpen(true)}
          />
        )}

        {currentTab === 'notes' && (
          <NotesView onOpenNote={(note) => setSelectedNote(note)} />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Architecture Deep-Dive Modal */}
      <ArchitectureModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Full Résumé Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Technical Note Reader Modal */}
      <NoteReaderModal
        note={selectedNote}
        onClose={() => setSelectedNote(null)}
      />

      {/* Direct Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

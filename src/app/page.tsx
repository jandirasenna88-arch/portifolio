"use client";

import { useEffect, useState } from "react";
import { INITIAL_PROJECTS, Project } from "@/data/portfolio";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ControlPanelModal } from "@/components/ControlPanelModal";

const STORAGE_KEY = "portfolio_projects_v1";

export default function Home() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Project[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed);
        }
      }
    } catch {
      // fallback to INITIAL_PROJECTS
    }
  }, []);

  const persistProjects = (next: Project[]) => {
    setProjects(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleAddProject = (project: Project) => {
    persistProjects([project, ...projects]);
  };

  const handleDeleteProject = (id: string) => {
    persistProjects(projects.filter((p) => p.id !== id));
  };

  const handleResetProjects = () => {
    persistProjects(INITIAL_PROJECTS);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenAdmin={() => setIsAdminOpen(true)} />

      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Projects
          projects={projects}
          onOpenAdmin={() => setIsAdminOpen(true)}
        />
        <Contact />
      </main>

      <Footer />

      <ControlPanelModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        projects={projects}
        onAddProject={handleAddProject}
        onDeleteProject={handleDeleteProject}
        onResetProjects={handleResetProjects}
      />
    </div>
  );
}

"use client";

import { useState } from "react";
import { Project } from "@/data/portfolio";
import { ExternalLink, Code2, FolderGit2, Plus } from "lucide-react";

interface ProjectsProps {
  projects: Project[];
  onOpenAdmin: () => void;
}

export function Projects({ projects, onOpenAdmin }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = [
    "Todos",
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const filtered =
    selectedCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projetos" className="py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <FolderGit2 className="h-4 w-4" />
              Portfólio
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projetos em Destaque
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Aplicações reais publicadas em produção.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
          >
            <Plus className="h-4 w-4" />
            Adicionar Projeto
          </button>
        </div>

        {/* Category Filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? "bg-cyan-500 text-slate-950 font-semibold"
                  : "border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-1"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="rounded-md bg-indigo-500/15 px-2.5 py-1 text-[11px] font-medium text-indigo-300 border border-indigo-500/20">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-300 border border-slate-700/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-800/80">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Ver Demo
                </a>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Código
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


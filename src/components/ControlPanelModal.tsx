"use client";

import { useState } from "react";
import { Project } from "@/data/portfolio";
import { X, Plus, Trash2, RotateCcw, SlidersHorizontal } from "lucide-react";

interface ControlPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onAddProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onResetProjects: () => void;
}

export function ControlPanelModal({
  isOpen,
  onClose,
  projects,
  onAddProject,
  onDeleteProject,
  onResetProjects,
}: ControlPanelModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Sistema Web");
  const [tagsInput, setTagsInput] = useState("Next.js, TypeScript, Tailwind CSS");
  const [demoUrl, setDemoUrl] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !demoUrl.trim()) {
      setError("Preencha título, descrição e URL da demo.");
      return;
    }

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const newProject: Project = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      category: category.trim() || "Projeto",
      tags: tags.length > 0 ? tags : ["Web"],
      demoUrl: demoUrl.trim(),
      repoUrl: repoUrl.trim() || undefined,
      featured: true,
    };

    onAddProject(newProject);
    setTitle("");
    setDescription("");
    setDemoUrl("");
    setRepoUrl("");
    setError("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b1020] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-5 w-5 text-cyan-400" />
            <h2 className="text-lg font-bold text-white">
              Painel de Controle — Projetos
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            aria-label="Fechar painel"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Add Form */}
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <h3 className="text-sm font-semibold text-cyan-300">
            Adicionar Novo Projeto
          </h3>

          {error && (
            <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Título *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Dashboard de IA"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                Categoria
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Ex: Sistema Web, IA, Landing Page"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Descrição (Problema / Solução) *
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva brevemente o objetivo e a solução do projeto..."
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Tecnologias (separadas por vírgula)
            </label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="Next.js, TypeScript, Tailwind CSS"
              className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                URL da Demo *
              </label>
              <input
                type="url"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://meu-projeto.vercel.app"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">
                URL do Código Fonte (opcional)
              </label>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/usuario/repo"
                className="w-full rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Salvar Projeto no Portfólio
          </button>
        </form>

        {/* Existing Projects List */}
        <div className="mt-8 border-t border-slate-800 pt-5">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-200">
              Projetos Cadastrados ({projects.length})
            </h3>
            <button
              type="button"
              onClick={onResetProjects}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restaurar Padrão
            </button>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2"
              >
                <div className="min-w-0 pr-3">
                  <p className="truncate text-sm font-medium text-white">
                    {p.title}
                  </p>
                  <p className="truncate text-xs text-slate-400">{p.demoUrl}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteProject(p.id)}
                  className="rounded-md p-1.5 text-slate-400 hover:bg-red-500/15 hover:text-red-400"
                  aria-label={`Remover ${p.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


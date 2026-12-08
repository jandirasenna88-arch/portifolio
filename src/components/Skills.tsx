import { SKILL_CATEGORIES, SkillCategory } from "@/data/portfolio";
import { Cpu, Layout, Database, Cloud, Layers } from "lucide-react";

const ICON_MAP: Record<SkillCategory["iconName"], React.ReactNode> = {
  cpu: <Cpu className="h-5 w-5 text-cyan-400" />,
  layout: <Layout className="h-5 w-5 text-sky-400" />,
  database: <Database className="h-5 w-5 text-indigo-400" />,
  cloud: <Cloud className="h-5 w-5 text-purple-400" />,
};

export function Skills() {
  return (
    <section id="habilidades" className="py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <Layers className="h-4 w-4" />
            Stack Técnica
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Tecnologias & Habilidades
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400">
            Ferramentas e frameworks que utilizo diariamente para construir
            soluções rápidas, seguras e escaláveis.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="glass-card rounded-2xl p-6 transition"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700/60">
                {ICON_MAP[category.iconName]}
              </div>
              <h3 className="text-base font-semibold text-white">
                {category.title}
              </h3>
              <ul className="mt-4 space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-slate-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/80" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


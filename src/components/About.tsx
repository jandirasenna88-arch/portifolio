import { ABOUT_METRICS } from "@/data/portfolio";
import { UserCheck } from "lucide-react";

export function About() {
  return (
    <section id="sobre" className="py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <UserCheck className="h-4 w-4" />
              Sobre Mim
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Transformando ideias complexas em produtos digitais elegantes
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Sou desenvolvedor focado em criar aplicações web completas,
              combinando arquitetura moderna no frontend e backend com o poder
              da Inteligência Artificial Generativa e agentes autônomos.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Meu diferencial está na entrega ponta a ponta: desde a prototipação
              e design system até o deploy em nuvem, SEO técnico e integração
              de fluxos inteligentes que geram resultado real para negócios.
            </p>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {ABOUT_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="glass-card rounded-2xl p-6 text-center transition"
              >
                <div className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                  {metric.value}
                </div>
                <div className="mt-2 text-xs font-medium text-slate-400">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


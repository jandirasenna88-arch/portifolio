import { ArrowRight, Sparkles, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/20 via-indigo-500/15 to-purple-600/20 blur-3xl"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-xs font-medium text-cyan-300">
          <Sparkles className="h-3.5 w-3.5" />
          Disponível para novos projetos & consultorias
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          Engenheiro de Software &{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
            Especialista em IA
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          Construindo aplicações web de alta performance, interfaces modernas e
          soluções inteligentes com foco em escalabilidade, experiência do
          usuário e automação com Inteligência Artificial.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projetos"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:opacity-90"
          >
            Ver Projetos
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#contato"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition hover:border-cyan-500/50 hover:text-white"
          >
            <Mail className="h-4 w-4 text-cyan-400" />
            Entrar em Contato
          </a>
        </div>
      </div>
    </section>
  );
}


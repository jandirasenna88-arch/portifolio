"use client";

import { useState } from "react";
import { Mail, Send, CheckCircle2, Code2, Briefcase } from "lucide-react";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = "Informe seu nome (mínimo 2 caracteres).";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Informe um e-mail válido.";
    }
    if (!message.trim() || message.trim().length < 10) {
      newErrors.message = "Escreva uma mensagem com pelo menos 10 caracteres.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
  };

  return (
    <section id="contato" className="py-20 border-t border-slate-800/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
              <Mail className="h-4 w-4" />
              Contato
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Vamos construir algo juntos?
            </h2>
            <p className="text-sm leading-relaxed text-slate-300">
              Tem um projeto em mente, precisa de uma aplicação web moderna ou
              quer integrar Inteligência Artificial no seu negócio? Envie uma
              mensagem.
            </p>

            <div className="pt-4 space-y-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-sm text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
              >
                <Code2 className="h-5 w-5 text-cyan-400" />
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-sm text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
              >
                <Briefcase className="h-5 w-5 text-cyan-400" />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:contato@exemplo.com"
                className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-3.5 text-sm text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
              >
                <Mail className="h-5 w-5 text-cyan-400" />
                <span>contato@exemplo.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              {submitted && (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  Mensagem enviada com sucesso! Retornarei em breve.
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Nome
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome completo"
                  className={`w-full rounded-xl border bg-slate-900/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none ${
                    errors.name
                      ? "border-red-500/70 focus:border-red-400"
                      : "border-slate-700/80 focus:border-cyan-500"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  E-mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                  className={`w-full rounded-xl border bg-slate-900/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none ${
                    errors.email
                      ? "border-red-500/70 focus:border-red-400"
                      : "border-slate-700/80 focus:border-cyan-500"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">
                  Mensagem
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Conte um pouco sobre o seu projeto..."
                  className={`w-full rounded-xl border bg-slate-900/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none ${
                    errors.message
                      ? "border-red-500/70 focus:border-red-400"
                      : "border-slate-700/80 focus:border-cyan-500"
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-90"
              >
                <Send className="h-4 w-4" />
                Enviar Mensagem
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}


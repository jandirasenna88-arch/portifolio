export function Footer() {
  return (
    <footer className="border-t border-slate-800/70 py-8 text-center text-xs text-slate-500">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} Dev.AI — Portfólio Profissional.</p>
        <p>Construído com Next.js, TypeScript & Tailwind CSS.</p>
      </div>
    </footer>
  );
}


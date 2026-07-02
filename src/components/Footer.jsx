import { profile } from "../siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink border-t border-white/10 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-slate-500">
          © {year} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
        <a
          href="#top"
          className="font-mono text-xs text-slate-500 hover:text-white transition-colors"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

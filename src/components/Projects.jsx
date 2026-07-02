import { Github, ExternalLink } from "lucide-react";
import { projects } from "../siteData";

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-3">{projects.eyebrow}</p>
          <h2 className="section-heading">{projects.heading}</h2>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {projects.items.map((project) => (
            <article
              key={project.index}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
            >
              <span className="font-mono text-xs font-semibold text-slate-300">
                {project.index}
              </span>
              <h3 className="mt-3 text-lg font-bold leading-snug text-ink">
                {project.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-signal/10 px-2.5 py-1 font-mono text-[11px] font-medium text-signal"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-5">
                {/* TODO: point these at your real repo / live demo URLs in src/siteData.js */}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent transition-colors"
                >
                  <Github size={16} />
                  Source
                </a>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-accent transition-colors"
                  >
                    <ExternalLink size={16} />
                    Live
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

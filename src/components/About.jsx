import { about } from "../siteData";

export default function About() {
  return (
    <section id="about" className="bg-white py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="eyebrow mb-3">{about.eyebrow}</p>
            <h2 className="section-heading mb-8">{about.heading}</h2>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-base leading-relaxed text-slate-600">
                  {p}
                </p>
              ))}
            </div>
          </div>

          {/* Stat / spec panel — reinforces the "engineering spec sheet"
              motif established in the hero and nav eyebrows. */}
          <div className="lg:pt-16">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 shadow-card">
              <p className="font-mono text-xs uppercase tracking-wide text-slate-400 mb-5">
                profile.json
              </p>
              <dl className="space-y-5">
                {about.stats.map((stat) => (
                  <div key={stat.label} className="border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                    <dt className="font-mono text-xs text-slate-400">{stat.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-ink">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

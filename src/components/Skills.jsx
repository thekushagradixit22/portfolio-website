import { skills } from "../siteData";

export default function Skills() {
  return (
    <section id="skills" className="bg-slate-50 py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-14">
          <p className="eyebrow mb-3">{skills.eyebrow}</p>
          <h2 className="section-heading">{skills.heading}</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {skills.categories.map((cat) => (
            <div
              key={cat.title}
              className="rounded-xl border border-slate-200 bg-white p-7 shadow-card transition-shadow hover:shadow-card-hover"
            >
              <h3 className="text-lg font-bold text-ink">{cat.title}</h3>
              <p className="mt-1 mb-6 text-sm text-slate-500">{cat.description}</p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

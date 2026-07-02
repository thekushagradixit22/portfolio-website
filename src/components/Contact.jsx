import { useState } from "react";
import { Github, Linkedin, Code2, Mail, Send } from "lucide-react";
import { contact } from "../siteData";

const socialIcons = {
  GitHub: Github,
  LinkedIn: Linkedin,
  LeetCode: Code2,
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // -----------------------------------------------------------------
    // WIRING THIS UP TO ACTUALLY SEND EMAIL:
    // This demo only shows a confirmation state locally. To make it work
    // for real, pick one:
    //   1. Formspree (easiest): https://formspree.io — replace this
    //      function body with a fetch() POST to your form endpoint.
    //   2. EmailJS: https://www.emailjs.com — call emailjs.send() here.
    //   3. Your own backend: POST `form` to your API route.
    // -----------------------------------------------------------------
    console.log("Contact form submitted:", form);
    setStatus("sent");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-ink py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: intro + social links */}
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wide text-accent-light">
              {contact.eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {contact.heading}
            </h2>
            <p className="mt-5 max-w-md text-slate-400 leading-relaxed">
              {contact.description}
            </p>

            <a
              href={`mailto:${contact.email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              <Mail size={16} />
              {contact.email}
            </a>

            <div className="mt-10 flex items-center gap-3">
              {contact.socials.map((s) => {
                const Icon = socialIcons[s.label] ?? Mail;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-accent hover:text-white"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-7 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-400">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Jane Doe"
                  className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-400">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="jane@company.com"
                  className="w-full rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the role or project..."
                  className="w-full resize-none rounded-md border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-accent"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                <Send size={15} />
                Send Message
              </button>

              {status === "sent" && (
                <p className="text-center text-sm font-medium text-signal-light">
                  Thanks — your message has been captured. I'll get back to you soon.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

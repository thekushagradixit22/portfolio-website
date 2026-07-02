// ---------------------------------------------------------------------------
// SITE CONTENT
// This file is the single source of truth for every piece of text, link,
// and tag on the site. Edit values here — you should rarely need to touch
// the component files to update copy.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Alex Chen",
  role: "Software Engineer",
  logoInitials: "AC",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "// available_for_swe_roles",
  headline:
    "Computer Science & Engineering Candidate | Algorithmic Problem Solver | Full-Stack Developer",
  subheadline:
    "Specializing in distributed systems, competitive programming (C++/Python), and intelligent machine learning architectures.",
  primaryCta: { label: "View My Work", href: "#projects" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const about = {
  eyebrow: "// 01_about",
  heading: "About Me",
  paragraphs: [
    "I'm a Computer Science & Engineering student who treats performance as a feature, not an afterthought. My work centers on backend architecture and algorithmic efficiency — finding the difference between a solution that passes and one that scales, and closing that gap through rigorous complexity analysis rather than trial and error.",
    "That mindset was forged in competitive programming, where every accepted submission is measured against the clock and the compiler. I've spent hundreds of hours eliminating Time Limit Exceeded bottlenecks, restructuring data flows, and reasoning precisely about time and space complexity under constraint — discipline I now carry into production systems.",
    "I'm equally drawn to the layers beneath the application: operating systems, computer architecture, and the coordination problems that emerge once a system stops running on a single machine. Building distributed mutual exclusion protocols taught me to think in terms of correctness guarantees, not just working code — a standard I hold myself to on every project I ship.",
  ],
  stats: [
    { label: "Focus", value: "Backend Architecture" },
    { label: "Core Strength", value: "Algorithmic Efficiency" },
    { label: "Currently Exploring", value: "Distributed Systems" },
  ],
};

export const skills = {
  eyebrow: "// 02_skills",
  heading: "Skills & Competencies",
  categories: [
    {
      title: "Languages",
      description: "Fluent, production-ready",
      items: ["C++", "Python", "JavaScript"],
    },
    {
      title: "Frameworks & Libraries",
      description: "Tools I build with",
      items: ["React", "FastAPI", "yfinance"],
    },
    {
      title: "Core Competencies",
      description: "Systems-level depth",
      items: [
        "Distributed Systems",
        "Mutual Exclusion Protocols",
        "Lamport's Algorithm",
        "Ricart–Agrawala Algorithm",
        "Machine Learning (Random Forest)",
        "Operating Systems",
        "Computer Organization & Architecture (COA)",
      ],
    },
  ],
};

export const projects = {
  eyebrow: "// 03_projects",
  heading: "Projects",
  items: [
    {
      index: "01",
      title: "Intelligent Trading Decision Support System",
      description:
        "A multi-layer financial application for forex predictions utilizing machine learning models to assist in data-driven trading decisions.",
      tech: ["React", "FastAPI", "yfinance", "Random Forest ML"],
      githubUrl: "https://github.com/your-username/trading-decision-support", // TODO: replace with your repo URL
      liveUrl: null, // TODO: add a live demo URL if you have one, or leave null to hide the link
    },
    {
      index: "02",
      title: "Distributed System Algorithm Simulators",
      description:
        "Programmed simulations of complex token and non-token based mutual exclusion algorithms, including Lamport's and Ricart–Agrawala.",
      tech: ["C++", "Python"],
      githubUrl: "https://github.com/your-username/distributed-mutex-simulators", // TODO: replace with your repo URL
      liveUrl: null,
    },
    {
      index: "03",
      title: "Competitive Programming & Optimization Tracker",
      description:
        "A repository of highly optimized algorithmic solutions focusing on time and space complexity reductions for advanced data structure challenges.",
      tech: ["C++", "Python", "Data Structures & Algorithms"],
      githubUrl: "https://github.com/your-username/cp-optimization-tracker", // TODO: replace with your repo URL
      liveUrl: null,
    },
  ],
};

export const contact = {
  eyebrow: "// 04_contact",
  heading: "Let's Build Something Reliable",
  description:
    "Open to full-time roles, internships, and collaborations in backend, distributed systems, or applied ML. The fastest way to reach me is the form below.",
  // Replace with your real handles / profile URLs
  socials: [
    { label: "GitHub", href: "https://github.com/your-username" },
    { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
    { label: "LeetCode", href: "https://leetcode.com/your-username" },
  ],
  email: "your.email@example.com",
};

// ---------------------------------------------------------------------------
// SITE CONTENT
// This file is the single source of truth for every piece of text, link,
// and tag on the site. Edit values here — you should rarely need to touch
// the component files to update copy.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Kushagra Dixit",
  role: "Software Engineer",
  logoInitials: "KD",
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
    "Specializing in full-stack web development, applied machine learning, and competitive programming (C++/Python) — with 400+ DSA problems solved.",
  primaryCta: { label: "View My Work", href: "#projects" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const about = {
  eyebrow: "// 01_about",
  heading: "About Me",
  paragraphs: [
    "I'm a Computer Science & Engineering undergraduate at Madan Mohan Malaviya University of Technology, Gorakhpur (Class of 2027, CGPA 8.41/10.0), who treats performance as a feature, not an afterthought. That habit is backed by numbers: I've solved 400+ Data Structures & Algorithms problems across LeetCode, CodeChef, and HackerRank, closing the gap between a solution that passes and one that scales.",
    "I got hands-on exposure to large-scale IT systems during a training stint at the Ordnance Clothing Factory, Shahjahanpur, in the defense manufacturing sector — analyzing workflow automation and helping optimize how data moves through a structured, high-stakes operation.",
    "Day to day, I build end-to-end: full-stack web apps like a real-time weather platform on React, and applied ML systems like a customer churn predictor built with Scikit-Learn. I'm currently deepening my interest in AI/ML, cybersecurity, and NLP, grounded in coursework spanning DBMS, Operating Systems, Computer Networks, and Optimization Techniques.",
  ],
  stats: [
    { label: "Focus", value: "Full-Stack & Applied ML" },
    { label: "Core Strength", value: "400+ DSA Problems Solved" },
    { label: "Currently Exploring", value: "AI/ML & Cybersecurity" },
  ],
};

export const skills = {
  eyebrow: "// 02_skills",
  heading: "Skills & Competencies",
  categories: [
    {
      title: "Languages",
      description: "Fluent, production-ready",
      items: ["Python", "C++", "JavaScript"],
    },
    {
      title: "Frameworks & Tools",
      description: "Tools I build with",
      items: [
        "React.js",
        "Flask",
        "Streamlit",
        "Axios",
        "Scikit-Learn",
        "XGBoost",
        "Git & GitHub",
        "MySQL",
        "Vercel",
      ],
    },
    {
      title: "Core Competencies",
      description: "Coursework & focus areas",
      items: [
        "Data Structures & Algorithms",
        "Database Management Systems",
        "Operating Systems",
        "Computer Networks",
        "Machine Learning",
        "Web Development",
        "Optimization Techniques",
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
      title: "React-Based Weather Forecast App",
      description:
        "A responsive weather forecast web app with real-time data integration via REST APIs, letting users search and view live conditions across multiple cities.",
      tech: ["React", "JavaScript", "OpenWeather API", "Axios", "Vercel"],
      githubUrl: "https://github.com/thekushagradixit22", // TODO: point at the exact repo for this project
      liveUrl: "https://weather-murex-seven-61.vercel.app/",
    },
    {
      index: "03",
      title: "Customer Churn Prediction System",
      description:
        "An end-to-end machine learning pipeline built with Python and Scikit-Learn to predict customer churn with ~80% accuracy, including feature engineering and full model evaluation (precision, recall, F1-score).",
      tech: ["Python", "Pandas", "Scikit-Learn", "Random Forest", "Streamlit"],
      githubUrl: "https://github.com/thekushagradixit22", // TODO: point at the exact repo for this project
      liveUrl: "https://customer-churn-prediction-xryz2xomegzqptx2hmtgv8.streamlit.app/",
    },
  ],
};

export const contact = {
  eyebrow: "// 04_contact",
  heading: "Let's Build Something Reliable",
  description:
    "Open to full-time roles, internships, and collaborations in full-stack development or applied ML. The fastest way to reach me is the form below.",
  socials: [
    { label: "GitHub", href: "https://github.com/thekushagradixit22" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/dixit-kushagra/" },
    { label: "LeetCode", href: "https://leetcode.com/your-username" }, // TODO: add your real LeetCode profile URL — wasn't listed on the resume
  ],
  email: "dixitkushagra2217@gmail.com",
};
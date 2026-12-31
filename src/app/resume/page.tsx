"use client";

import React from "react";
import { BackButton } from "@/components/back-button";
import { Download, ExternalLink } from "lucide-react";
import { resume } from "@/lib/site";

// ── Resume data matching the uploaded PDF ──────────────────────────────────────

const CONTACT = {
  email: "himanshu.h2024@nst.rishihood.edu.in",
  phone: "+91 70785 44148",
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/himanshupandey14/" },
  github: { label: "GitHub", href: "https://github.com/14-himanshu" },
  leetcode: { label: "LeetCode", href: "https://leetcode.com/u/userxx/" },
  portfolio: { label: "Portfolio", href: "https://www.himanshupandey.me/" },
};

const SKILLS = {
  "Programming Languages": "Python, JavaScript, TypeScript, SQL",
  "Generative AI & LLMs": "LangGraph, LangChain, RAG, Vector Embeddings",
  "Machine Learning & Data": "Scikit-learn, PyTorch, Pandas, NumPy, Natural Language Processing",
  "Databases & Vector Stores": "PostgreSQL, MongoDB",
  "Backend & DevOps": "FastAPI, Docker, Git and GitHub",
  "Core CS": "Computer Networks, Data Structures and Algorithms, DBMS",
};

const OPEN_SOURCE = [
  {
    org: "JupyterLab",
    repo: "jupyterlab/jupyterlab & jupyter-chat",
    date: "Nov – Dec 2026",
    prs: [
      { label: "9 PRs", href: "https://github.com/jupyterlab/jupyterlab/pulls?q=is%3Apr+author%3A14-himanshu+is%3Amerged" },
      { label: "jupyter-chat #608", href: "https://github.com/jupyterlab/jupyter-chat/pull/608" },
    ],
    bullets: [
      "Merged 9 PRs into JupyterLab, resolving bugs in the debugger, completer, windowed-list, notebook, and codemirror while patching the settings editor restore flow, adding Galata test coverage, and updating documentation guidelines.",
      "Added screen reader announcements for incoming messages in jupyterlab/jupyter-chat.",
    ],
  },
  {
    org: "OWASP Nest",
    repo: "OWASP/Nest",
    date: "Dec 2026",
    prs: [
      { label: "PR #5966", href: "https://github.com/OWASP/Nest/pull/5966" },
      { label: "PR #5957", href: "https://github.com/OWASP/Nest/pull/5957" },
    ],
    bullets: [
      "Validated effective start/end dates on partial program updates (update_program) and added unit tests for apps.ai.text_splitting.",
    ],
  },
  {
    org: "Rocket.Chat & FindMyGSoC",
    repo: "RocketChat/server-snap & FindMyGSoC",
    date: "Nov 2026",
    prs: [
      { label: "server-snap #85", href: "https://github.com/RocketChat/server-snap/pull/85" },
      { label: "FindMyGSoC #2109", href: "https://github.com/S3DFX-CYBER/FindMyGSoC/pull/2109" },
      { label: "#2114", href: "https://github.com/S3DFX-CYBER/FindMyGSoC/pull/2114" },
    ],
    bullets: [
      "Resolved a snap hook failure blocking mongod from locating bundled shared libraries via dpkg architecture fallback.",
      "Eliminated per-keystroke DOM re-renders with 250ms debounced input handlers and encapsulated rawScore tiebreaker logic.",
    ],
  },
];

const PROJECTS = [
  {
    title: "Nexus Research",
    subtitle: "Autonomous Multi-Agent AI Research Assistant",
    date: "July 2026",
    stack: "React, TypeScript, FastAPI, PostgreSQL, LangGraph, Gemini, Tavily",
    live: "https://nexus-research-omega.vercel.app/",
    github: "https://github.com/14-himanshu/nexus-research",
    bullets: [
      "Orchestrated a LangGraph state machine to plan, research, fact-check, and compile verified reports autonomously.",
      "Integrated Tavily Search API for crawling and enforced a self-correction loop that prevents AI hallucinations.",
      "Provisioned a FastAPI / PostgreSQL backend with BYOK Gemini support, workspace isolation, and status polling.",
      "Composed a Framer Motion interface with an AgentTracker panel, clean Paper Mode, and one-click PDF export.",
    ],
  },
  {
    title: "Slate",
    subtitle: "Real-Time Encrypted Communication Platform",
    date: "December 2025",
    stack: "React 19, TypeScript, Node.js, WebSockets, WebRTC, MongoDB, Cloudinary",
    live: "https://slate-project.vercel.app/",
    github: "https://github.com/14-himanshu/slate",
    bullets: [
      "Built a real-time engine on WebSockets and Node.js with sub-50ms dispatch and concurrent user session support.",
      "Secured direct messaging with client-side RSA-OAEP + AES-GCM encryption for zero-knowledge end-to-end privacy.",
      "Implemented peer-to-peer WebRTC audio/video calls with dynamic ICE negotiation and Cloudinary media sharing.",
      "Crafted a React 19 / TypeScript UI with threaded conversations, live presence indicators, and dark-mode design.",
    ],
  },
  {
    title: "Second Brain",
    subtitle: "AI-Powered Knowledge Workspace",
    date: "December 2025",
    stack: "React, TypeScript, FastAPI, Express, LangGraph, BullMQ, Redis, MongoDB",
    live: "https://secondbrain-chi.vercel.app/",
    github: "https://github.com/14-himanshu/secondbrain-monorepo",
    bullets: [
      "Architected a LangGraph RAG agent in FastAPI to retrieve and stream Vector Search responses with citations.",
      "Engineered an async BullMQ/Redis pipeline in Express to scrape, chunk, embed, and index multi-source knowledge.",
      "Designed an SSE-powered frontend dashboard to progressively reveal model reasoning traces as each answer renders.",
      "Developed a Manifest V3 Chrome extension for one-click web clipping, wired to OAuth 2.0 and Razorpay payments.",
    ],
  },
];

const EDUCATION = [
  {
    institution: "Newton School of Technology, Rishihood University",
    detail: "Bachelor of Technology (Computer Science) — CGPA: 7.47/10.0",
    year: "2024 – 2028",
  },
  {
    institution: "Kendriya Vidyalaya Almora",
    detail: "Intermediate (Class XII) — Grade: 8.8/10.0",
    year: "2022 – 2023",
  },
  {
    institution: "Holy Angel Public School",
    detail: "Matriculation (Class X) — Grade: 9.0/10.0",
    year: "2020 – 2021",
  },
];

const CERTIFICATIONS = [
  {
    title: "Google AI Essentials Specialization",
    issuer: "Google",
    url: "https://www.coursera.org/account/accomplishments/specialization/AJOQZEZI5IV5",
    date: "Jun 2026",
    bullets: [
      "Completed a rigorous 5-course curriculum covering advanced prompt engineering frameworks, productivity optimization, and responsible AI architectures.",
      "Mastered practical generative AI strategies to accelerate software development workflows, automate data-driven problem solving, and mitigate algorithmic bias.",
    ],
  },
];

const ACHIEVEMENTS = [
  "CodeChef: Reached peak rating 1205 and Global Rank 678 of 10,000+ in Starters 265, completing 5 of 7 problems.",
  "LeetCode: Sharpened algorithmic thinking through daily practice, applying DSA patterns to craft optimal solutions.",
  "WorldQuant Challenge: Earned Gold level, constructing quantitative alphas on the USA TOP3000 universe.",
  "Hackathons: Participated in multiple hackathons, building and demoing working prototypes under tight deadlines with teammates.",
];

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="resume-section-heading">
      <h2>{children}</h2>
      <div className="resume-rule" />
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function ResumePage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* ── Sticky Toolbar ── */}
      <header className="resume-toolbar border-b border-border/40">
        <div className="resume-toolbar-inner max-w-5xl">
          <div className="resume-toolbar-left">
            <BackButton label="Back" href="/" />
          </div>

          <div className="flex-1 flex justify-center">
            <span className="text-sm font-medium text-muted-foreground hidden sm:inline-block">
              Interactive Resume
            </span>
          </div>

          <div className="resume-toolbar-right">
            <a
              href={resume.href}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-action-btn resume-action-btn--ghost"
              title="Open Original PDF"
            >
              <ExternalLink size={15} />
              <span className="resume-action-label">Open PDF</span>
            </a>
            <a
              href={resume.href}
              download={resume.fileName}
              className="resume-action-btn resume-action-btn--primary"
              title="Download PDF"
            >
              <Download size={15} />
              <span className="resume-action-label">Download</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── Beautiful HTML Resume ── */}
      <div className="resume-page-wrapper">
        <div className="resume-document">
          {/* ── Header ── */}
          <div className="resume-header">
            <h1 className="resume-name">Himanshu Pandey</h1>
            <p className="resume-title">Full-Stack Engineer • Building production-grade distributed systems • Open to SDE Internships</p>
            <div className="resume-contact-row">
              <span>{CONTACT.phone}</span>
              <span className="resume-contact-sep">|</span>
              <a href={`mailto:${CONTACT.email}`} className="resume-contact-link">
                {CONTACT.email}
              </a>
              <span className="resume-contact-sep">|</span>
              <a href={CONTACT.linkedin.href} target="_blank" rel="noopener noreferrer" className="resume-contact-link">
                LinkedIn
              </a>
              <span className="resume-contact-sep">|</span>
              <a href={CONTACT.github.href} target="_blank" rel="noopener noreferrer" className="resume-contact-link">
                GitHub
              </a>
              <span className="resume-contact-sep">|</span>
              <a href={CONTACT.leetcode.href} target="_blank" rel="noopener noreferrer" className="resume-contact-link">
                LeetCode
              </a>
              <span className="resume-contact-sep">|</span>
              <a href={CONTACT.portfolio.href} target="_blank" rel="noopener noreferrer" className="resume-contact-link">
                {CONTACT.portfolio.label}
              </a>
            </div>
          </div>

          {/* ── Technical Skills ── */}
          <section className="resume-section">
            <SectionHeading>Technical Skills</SectionHeading>
            <div className="resume-skills-grid">
              {Object.entries(SKILLS).map(([category, items]) => (
                <div key={category} className="resume-skill-row">
                  <span className="resume-skill-label">{category}:</span>
                  <span className="resume-skill-value">{items}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ── Open Source Contributions ── */}
          <section className="resume-section">
            <SectionHeading>Open Source Contributions</SectionHeading>
            {OPEN_SOURCE.map((item) => (
              <div key={item.org} className="resume-project">
                <div className="resume-project-header">
                  <div>
                    <span className="resume-project-title">{item.org}</span>
                    <span className="resume-project-subtitle"> — {item.repo}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="resume-project-links">
                      {item.prs.map((pr, idx) => (
                        <React.Fragment key={pr.href}>
                          {idx > 0 && <span className="resume-contact-sep">|</span>}
                          <a href={pr.href} target="_blank" rel="noopener noreferrer" className="resume-link-pill">
                            {pr.label}
                          </a>
                        </React.Fragment>
                      ))}
                    </div>
                    <span className="resume-date">{item.date}</span>
                  </div>
                </div>
                <ul className="resume-bullet-list mt-1.5">
                  {item.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* ── Projects ── */}
          <section className="resume-section">
            <SectionHeading>Projects</SectionHeading>
            {PROJECTS.map((project) => (
              <div key={project.title} className="resume-project">
                <div className="resume-project-header">
                  <div>
                    <span className="resume-project-title">{project.title}</span>
                    <span className="resume-project-subtitle"> — {project.subtitle}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="resume-project-links hidden sm:flex">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="resume-link-pill">
                        GitHub
                      </a>
                      <span className="resume-contact-sep">|</span>
                      <a href={project.live} target="_blank" rel="noopener noreferrer" className="resume-link-pill">
                        Live Demo
                      </a>
                    </div>
                    <span className="resume-date">{project.date}</span>
                  </div>
                </div>
                <p className="resume-stack">{project.stack}</p>
                <ul className="resume-bullet-list">
                  {project.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* ── Education ── */}
          <section className="resume-section">
            <SectionHeading>Education</SectionHeading>
            {EDUCATION.map((edu) => (
              <div key={edu.institution} className="resume-edu-row">
                <div>
                  <span className="resume-edu-institution">{edu.institution}</span>
                  <p className="resume-edu-detail">{edu.detail}</p>
                </div>
                <span className="resume-date">{edu.year}</span>
              </div>
            ))}
          </section>

          {/* ── Certifications ── */}
          <section className="resume-section">
            <SectionHeading>Certifications</SectionHeading>
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title} className="resume-project">
                <div className="resume-project-header">
                  <div>
                    {cert.url ? (
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="resume-project-title hover:underline underline-offset-4 cursor-pointer"
                      >
                        {cert.title}
                      </a>
                    ) : (
                      <span className="resume-project-title">{cert.title}</span>
                    )}
                    {cert.issuer && <span className="resume-project-title"> | {cert.issuer}</span>}
                  </div>
                  <span className="resume-date">{cert.date}</span>
                </div>
                <ul className="resume-bullet-list mt-2">
                  {cert.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* ── Achievements ── */}
          <section className="resume-section">
            <SectionHeading>Achievements & Coding Profiles</SectionHeading>
            <ul className="resume-bullet-list">
              {ACHIEVEMENTS.map((achievement, i) => {
                const [boldPart, rest] = achievement.split(": ");
                return (
                  <li key={i}>
                    <strong>{boldPart}:</strong> {rest}
                  </li>
                );
              })}
            </ul>
          </section>

        </div>
      </div>
    </main>
  );
}

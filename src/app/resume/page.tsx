"use client";

import React from "react";
import { BackButton } from "@/components/back-button";
import { Download, ExternalLink } from "lucide-react";
import { resume } from "@/lib/site";

// ── Resume data matching the uploaded PDF ──────────────────────────────────────

const CONTACT = {
  email: "himanshu.h2024@nst.rishihood.edu.in",
  phone: "+917078544148",
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/himanshupandey14/" },
  github: { label: "Github", href: "https://github.com/14-himanshu" },
  leetcode: { label: "Leetcode", href: "https://leetcode.com/u/userxx/" },
  portfolio: { label: "Personal Portfolio", href: "https://www.himanshupandey.me/" },
};

const EDUCATION = [
  {
    year: "2024-2028",
    degree: "Bachelor of Technology (Computer Science)",
    institute: "Newton School of Technology, Rishihood University",
    score: "7.47/10.0",
  },
  {
    year: "2022-2023",
    degree: "Intermediate (Class XII)",
    institute: "Kendriya Vidyalaya Almora",
    score: "8.8/10.0",
  },
  {
    year: "2020-2021",
    degree: "Matriculation (Class X)",
    institute: "Holy Angel Public School",
    score: "9.0/10.0",
  },
];

const ACHIEVEMENTS: React.ReactNode[] = [
  <>Merged <strong>9 PRs</strong> into <strong>JupyterLab</strong> (plus <strong>jupyter-chat #608</strong>), resolving bugs in the debugger, completer, <strong>windowed-list</strong>, notebook, and codemirror while patching the settings editor restore flow, adding <strong>Galata</strong> test coverage, and updating documentation guidelines.</>,
  <>Merged <strong>2 PRs</strong> into <strong>OWASP/Nest</strong> (<strong>#5966</strong>, <strong>#5957</strong>), validating effective start/end dates on partial <strong>update_program</strong> mutations and adding unit tests for <strong>apps.ai.text_splitting</strong>.</>,
  <>Contributed to <strong>Rocket.Chat/server-snap</strong> and <strong>FindMyGSoC</strong>, addressing a snap hook failure that blocked <strong>mongod</strong> from locating bundled libraries and eliminating per-keystroke DOM re-renders with <strong>250ms</strong> debounced input handlers.</>,
  <>Reached <strong>CodeChef</strong> peak rating <strong>1205</strong> and Global Rank <strong>678 of 10,000+</strong> in <strong>Starters 265</strong>, completing 5 of 7 problems.</>,
  <>Sharpened algorithmic thinking through daily <strong>LeetCode</strong> practice, applying <strong>DSA</strong> patterns to craft optimal solutions.</>,
  <>Earned <strong>Gold</strong> level in the <strong>WorldQuant</strong> Challenge, constructing quantitative alphas on the USA <strong>TOP3000</strong> universe.</>,
];

const PROJECTS = [
  {
    title: "Nexus Research",
    date: "July 2026",
    live: "https://nexus-research-omega.vercel.app/",
    github: "https://github.com/14-himanshu/nexus-research",
    bullets: [
      <>Orchestrated a <strong>LangGraph</strong> state machine to plan, research, <strong>fact-check</strong>, and compile <strong>verified reports</strong> autonomously.</>,
      <>Integrated <strong>Tavily Search API</strong> for crawling and enforced a <strong>self-correction loop</strong> that prevents <strong>AI hallucinations</strong>.</>,
      <>Provisioned a <strong>FastAPI / PostgreSQL</strong> backend with <strong>BYOK Gemini</strong> support, workspace isolation, and status polling.</>,
      <>Composed a <strong>Framer Motion</strong> interface with an <strong>AgentTracker</strong> panel, clean <strong>Paper Mode</strong>, and one-click <strong>PDF</strong> export.</>,
    ],
  },
  {
    title: "Slate",
    date: "December 2025",
    live: "https://slate-project.vercel.app/",
    github: "https://github.com/14-himanshu/slate",
    bullets: [
      <>Built a <strong>real-time</strong> engine on <strong>WebSockets</strong> and <strong>Node.js</strong> with sub-<strong>50ms</strong> dispatch and concurrent user session support.</>,
      <>Secured direct messaging with client-side <strong>RSA-OAEP + AES-GCM</strong> encryption for zero-knowledge end-to-end privacy.</>,
      <>Implemented peer-to-peer <strong>WebRTC</strong> audio/video calls with dynamic <strong>ICE</strong> negotiation and <strong>Cloudinary</strong> media sharing.</>,
      <>Crafted a <strong>React 19 / TypeScript</strong> UI with threaded conversations, live presence indicators, and dark-mode design.</>,
    ],
  },
  {
    title: "Second Brain",
    date: "December 2025",
    live: "https://secondbrain-chi.vercel.app/",
    github: "https://github.com/14-himanshu/secondbrain-monorepo",
    bullets: [
      <>Architected a <strong>LangGraph RAG</strong> agent in <strong>FastAPI</strong> to retrieve and stream <strong>Vector Search</strong> responses with citations.</>,
      <>Engineered an async <strong>BullMQ/Redis</strong> pipeline in <strong>Express</strong> to scrape, chunk, embed, and index multi-source knowledge.</>,
      <>Designed a <strong>SSE</strong>-powered frontend dashboard to progressively reveal model reasoning traces as each answer renders.</>,
      <>Developed a <strong>Manifest V3</strong> Chrome extension for one-click web clipping, wired to <strong>OAuth 2.0</strong> and <strong>Razorpay</strong> payments.</>,
    ],
  },
];

const SKILLS = [
  ["Programming Languages", "Python, JavaScript, TypeScript, SQL"],
  ["Generative AI & LLMs", "LangGraph, LangChain, RAG, Vector Embeddings"],
  ["Machine Learning & Data", "Scikit-learn, PyTorch, Pandas, NumPy, Natural Language Processing"],
  ["Databases & Vector Stores", "PostgreSQL, MongoDB"],
  ["Backend & DevOps", "FastAPI, Docker, Git and Github"],
  ["Core CS", "Computer Networks, Data Structures and Algorithms, DBMS"],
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

      {/* ── PDF-Matched HTML Resume ── */}
      <div className="resume-page-wrapper">
        <div className="resume-document">
          {/* ── Header ── */}
          <div className="resume-header" style={{ textAlign: "left" }}>
            <h1 className="resume-name">Himanshu Pandey</h1>
            <p className="text-[0.84rem] text-[#222222] leading-snug mt-1">
              <strong>Phone:</strong> {CONTACT.phone}
            </p>
            <p className="text-[0.84rem] text-[#222222] leading-snug">
              <strong>Email:</strong>{" "}
              <a href={`mailto:${CONTACT.email}`} className="hover:underline">
                {CONTACT.email}
              </a>
            </p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.84rem] mt-0.5 text-[#1d4ed8]">
              <a href={CONTACT.linkedin.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {CONTACT.linkedin.label}
              </a>
              <span className="text-[#555555]">•</span>
              <a href={CONTACT.github.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {CONTACT.github.label}
              </a>
              <span className="text-[#555555]">•</span>
              <a href={CONTACT.leetcode.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {CONTACT.leetcode.label}
              </a>
              <span className="text-[#555555]">•</span>
              <a href={CONTACT.portfolio.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {CONTACT.portfolio.label}
              </a>
            </div>
          </div>

          {/* ── Education ── */}
          <section className="resume-section">
            <SectionHeading>EDUCATION</SectionHeading>
            <div className="overflow-x-auto">
              <table className="w-full text-[0.84rem] text-[#111111] border-collapse">
                <thead>
                  <tr className="text-left font-bold border-b border-transparent">
                    <th className="py-1 pr-3 w-[13%]">Year</th>
                    <th className="py-1 pr-3 w-[34%]">Degree/Exam</th>
                    <th className="py-1 pr-3 w-[41%]">Institute</th>
                    <th className="py-1 text-right w-[12%]">CGPA/Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {EDUCATION.map((edu) => (
                    <tr key={edu.year} className="align-top">
                      <td className="py-0.5 pr-3 whitespace-nowrap">{edu.year}</td>
                      <td className="py-0.5 pr-3">{edu.degree}</td>
                      <td className="py-0.5 pr-3">{edu.institute}</td>
                      <td className="py-0.5 text-right whitespace-nowrap">{edu.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ── Achievements ── */}
          <section className="resume-section">
            <SectionHeading>ACHIEVEMENTS</SectionHeading>
            <ul className="resume-bullet-list">
              {ACHIEVEMENTS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          {/* ── Projects ── */}
          <section className="resume-section">
            <SectionHeading>PROJECTS</SectionHeading>
            {PROJECTS.map((project) => (
              <div key={project.title} className="resume-project">
                <div className="resume-project-header">
                  <div className="flex flex-wrap items-baseline gap-1">
                    <span className="resume-project-title">{project.title}</span>
                    <span className="text-[0.84rem] text-[#222222]">
                      ( <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-[#1d4ed8] hover:underline">Github</a> )
                    </span>
                    <span className="text-[0.84rem] text-[#222222]">
                      ( <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-[#1d4ed8] hover:underline">Demo</a> )
                    </span>
                  </div>
                  <span className="resume-date">{project.date}</span>
                </div>
                <ul className="resume-bullet-list mt-1">
                  {project.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* ── Skills ── */}
          <section className="resume-section">
            <SectionHeading>SKILLS</SectionHeading>
            <ul className="resume-bullet-list">
              {SKILLS.map(([label, value]) => (
                <li key={label}>
                  <strong>{label}:</strong> {value}
                </li>
              ))}
            </ul>
          </section>

          {/* ── Extra-Curricular Activities ── */}
          <section className="resume-section mb-0">
            <SectionHeading>EXTRA-CURRICULAR ACTIVITIES</SectionHeading>
            <ul className="resume-bullet-list">
              <li>
                Participated in <strong>multiple hackathons</strong>, building and demoing working <strong>prototypes</strong> under tight deadlines with teammates.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}

"use client";
import { useState } from "react";
import { LuChevronDown, LuSearch } from "react-icons/lu";
import { resume } from "@/lib/projects";

const items = [
  [
    "Which roles are you looking for?",
    "I’m based in Delhi, India and open to fully remote Generative AI Engineer, Agentic AI Engineer, AI/ML Engineer and LLM Engineer positions, as well as paid remote internships.",
    "Get in touch",
    "#contact",
  ],
  [
    "Where can I see LangGraph and FastAPI in use?",
    "The Enterprise AI Orchestration System scopes chat sessions by user. The ERP workflow routes invoice checks, while AI Talent Engine uses WebSockets for interview practice.",
    "Explore featured projects",
    "#projects",
  ],
  [
    "Which projects use RAG?",
    "Enterprise Agentic RAG uses Pinecone retrieval before generation. Enterprise Document Intelligence uses local embeddings and FAISS to search a single PDF.",
    "Browse the implementations",
    "#more",
  ],
  [
    "How were the projects tested?",
    "The featured projects have GitHub Actions runs with mocked services. APL uses synthetic orders for evaluation. Open each project’s details for the testing scope and source links.",
    "View project evidence",
    "#projects",
  ],
  [
    "Can I try a demo?",
    "Explore buyer segments or compare shipping routes in the dashboards. For AI demos, use fictional data and avoid personal information.",
    "Browse applications",
    "#apps",
  ],
  [
    "What is your experience and education?",
    "I worked on machine learning projects at Unified Mentor and completed Python and AI/ML internships at QSkill. I hold an MCA in AI and Machine Learning from Amity University Online.",
    "See experience and education",
    "#experience",
  ],
  [
    "Where can I download your résumé?",
    "The GenAI résumé focuses on orchestration and retrieval. A separate AI/ML résumé covers predictive modelling and analytics.",
    "Download GenAI résumé",
    resume,
  ],
];
export default function FAQ() {
  const [query, setQuery] = useState("");
  const words = query
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/\s+/);
  const matches = items.filter(([q, a]) =>
    words.every((w) =>
      (q + " " + a)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes(w),
    ),
  );
  return (
    <section id="faq" className="block">
      <div className="wrap split">
        <div>
          <div className="overline">FAQ</div>
          <h2>Recruiter questions</h2>
          <label className="search">
            <LuSearch />
            <input
              aria-label="Search questions and answers"
              type="search"
              placeholder="Search skills, roles, demos…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
        <div>
          <span className="sr" role="status">
            {matches.length} matching questions
          </span>
          {matches.map(([q, a, label, url]) => (
            <details key={q}>
              <summary>
                {q} <LuChevronDown />
              </summary>
              <p>{a}</p>
              <a className="inline" href={url} download={url === resume}>
                {label}
              </a>
            </details>
          ))}
          {!matches.length && (
            <p>
              No matches.{" "}
              <button
                type="button"
                className="inline"
                onClick={() => setQuery("")}
              >
                Show all questions
              </button>{" "}
              or <a href="#contact">contact me</a>.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

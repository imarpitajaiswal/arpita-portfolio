import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Timeline from "@/components/Timeline";
import Certifications from "@/components/Certifications";
import Insights from "@/components/Insights";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import { github, linkedin } from "@/lib/projects";
import { LuArrowUp } from "react-icons/lu";

const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Arpita Jaiswal",
    jobTitle: "Generative AI & AI/ML Engineer",
    url: "https://arpita-portfolio-puce.vercel.app",
    sameAs: [github, linkedin],
    knowsAbout: [
      "Agentic AI",
      "LLM orchestration",
      "RAG",
      "LangGraph",
      "FastAPI",
      "Machine learning",
    ],
  },
};
export default function Home() {
  return (
    <div id="home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <Skills />
        <Timeline />
        <Certifications />
        <Insights />
        <FAQ />
        <Contact />
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Arpita Jaiswal</span>
        <a href="#home">
          Back to top <LuArrowUp />
        </a>
      </footer>
    </div>
  );
}

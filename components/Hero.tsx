import Image from "next/image";
import { LuArrowDown, LuDownload, LuMail } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { github, linkedin, email, resume } from "@/lib/projects";

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="person">
      <div className="bio">
        <div className="availability">
          <i />
          Open to remote roles<span>Delhi, India</span>
        </div>
        <h1 id="person">
          Arpita <span>Jaiswal</span>
        </h1>
        <p className="role">Generative AI &amp; AI/ML Engineer</p>
        <p className="intro">
          I build LangGraph workflows for invoice review and document search,
          and train models to flag delivery risks.
        </p>
        <p className="expertise">
          Agentic AI <b>·</b> LLM Orchestration <b>·</b> RAG <b>·</b> FastAPI
        </p>
        <div className="actions">
          <a className="btn solid" href="#projects">
            View projects <LuArrowDown />
          </a>
          <a className="btn" href={resume} download>
            GenAI résumé <LuDownload />
          </a>
        </div>
        <div className="social">
          <a href={github}>
            <FaGithub />
            GitHub
          </a>
          <a href={linkedin}>
            <FaLinkedin />
            LinkedIn
          </a>
          <a href={"mailto:" + email}>
            <LuMail />
            Email
          </a>
        </div>
      </div>
      <div className="portrait">
        <div className="orbit" aria-hidden="true">
          <i />
          <i />
        </div>
        <Image
          src="/portrait.webp"
          alt="Arpita Jaiswal"
          width={376}
          height={376}
          sizes="(max-width: 760px) 108px, (max-width: 1100px) 30vw, 376px"
          preload
        />
      </div>
    </section>
  );
}

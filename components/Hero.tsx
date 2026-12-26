import Image from "next/image";
import portrait from "@/public/portrait.webp";
import { LuArrowDown, LuMail } from "react-icons/lu";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { github, linkedin, email } from "@/lib/projects";
import { ResumeButton, ResumePicker } from "./Resume";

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
          I build AI applications in Python, from document search tools to
          agents that check invoices against company policies. I also develop
          predictive models that help teams decide which shipments need a closer
          look.
        </p>
        <p className="expertise">
          Agentic AI <b>·</b> LLM Orchestration <b>·</b> RAG <b>·</b> FastAPI
        </p>
        <div className="actions">
          <a className="btn solid" href="#projects">
            View Projects <LuArrowDown />
          </a>
          <ResumeButton />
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
          src={portrait}
          alt="Arpita Jaiswal"
          width={390}
          height={390}
          sizes="(max-width: 760px) 110px, (max-width: 1100px) 30vw, 390px"
          preload
        />
      </div>
      <ResumePicker />
    </section>
  );
}

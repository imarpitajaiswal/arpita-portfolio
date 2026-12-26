import Image from "next/image";
import portrait from "@/public/portrait.webp";
import { LuArrowDown } from "react-icons/lu";
import SocialLinks from "./SocialLinks";
import { ResumeButton, ResumePicker } from "./Resume";

export default function Hero() {
  return (
    <section className="wrap hero" aria-labelledby="person">
      <div className="bio">
        <div className="availability">
          <i />
          Open to Remote Opportunities<span>Delhi, India</span>
        </div>
        <h1 id="person">
          Arpita <span>Jaiswal</span>
        </h1>
        <p className="role">Generative AI &amp; AI/ML Engineer</p>
        <p className="intro">
          I build AI applications with large language models, agentic workflows
          and retrieval-augmented generation (RAG). My work ranges from
          orchestrating invoice reviews with LangGraph to predicting delivery
          risk with machine learning.
        </p>
        <p className="degree">
          MCA in Artificial Intelligence &amp; Machine Learning
        </p>
        <ul className="tags expertise" aria-label="Core skills">
          {[
            "Generative AI",
            "Agentic AI",
            "LangGraph",
            "RAG",
            "FastAPI",
            "Python",
          ].map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <div className="actions">
          <a className="btn solid" href="#projects">
            View Projects <LuArrowDown />
          </a>
          <ResumeButton />
        </div>
        <SocialLinks />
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

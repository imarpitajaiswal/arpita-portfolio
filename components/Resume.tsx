import { LuDownload, LuFileText, LuX } from "react-icons/lu";
import { resume } from "@/lib/projects";

export function ResumeButton() {
  return (
    <button className="btn resume-button" type="button" popoverTarget="resumes">
      Download Resume <LuDownload />
    </button>
  );
}

export function ResumePicker() {
  return (
    <div
      className="resume-picker"
      popover="auto"
      id="resumes"
      role="dialog"
      aria-labelledby="resume-title"
    >
      <button
        type="button"
        className="dismiss"
        aria-label="Close resume options"
        popoverTarget="resumes"
        popoverTargetAction="hide"
      >
        <LuX />
      </button>
      <div className="overline">One-page PDFs</div>
      <h2 id="resume-title">Download Resume</h2>
      <p>Choose the version that best fits your role.</p>
      <a download="Arpita-Jaiswal-Generative-AI-Engineer.pdf" href={resume}>
        <LuFileText />
        <span>
          Generative AI Engineer
          <small>Agent workflows, LLMs and retrieval</small>
        </span>
        <LuDownload />
      </a>
      <a download="Arpita-Jaiswal-AI-ML-Engineer.pdf" href="/resume.pdf">
        <LuFileText />
        <span>
          AI/ML Engineer<small>Predictive models and data analysis</small>
        </span>
        <LuDownload />
      </a>
    </div>
  );
}

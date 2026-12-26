import {
  LuArrowUpRight,
  LuChevronDown,
  LuArrowRight,
  LuWorkflow,
  LuDatabase,
  LuMessagesSquare,
  LuGitBranch,
  LuBrainCircuit,
  LuFileCheck2,
  LuUserRound,
  LuServer,
  LuLaptop,
  LuChartNoAxesColumn,
} from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
import Applications from "./Applications";
import Image from "next/image";
import { projects, github, type Project } from "@/lib/projects";

const diagrams = [
  [
    [LuLaptop, "Next.js"],
    [LuServer, "FastAPI"],
    [LuBrainCircuit, "LangGraph"],
  ],
  [
    [LuGitBranch, "Supervisor"],
    [LuDatabase, "Ledger + policy"],
    [LuFileCheck2, "Review"],
  ],
  [
    [LuUserRound, "Candidate"],
    [LuMessagesSquare, "Interview"],
    [LuChartNoAxesColumn, "Scoring"],
  ],
] as const;
function Diagram({ index }: { index: number }) {
  return (
    <div className={"diagram tint" + index} aria-hidden="true">
      {diagrams[index].map(([Icon, label], n) => (
        <div key={label}>
          <span>
            <Icon />
          </span>
          {label}
          {n !== 2 && <i />}
        </div>
      ))}
    </div>
  );
}
function Screenshot({ p }: { p: Project }) {
  return (
    <div className="screen-preview">
      <h4>Application preview</h4>{" "}
      {p.screen && (
        <figure>
          <a
            href={"/screens/" + p.id + ".webp"}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              unoptimized
              src={"/screens/" + p.id + ".webp"}
              width={p.screen[1]}
              height={p.screen[2]}
              alt={p.screen[0]}
            />
          </a>
          <figcaption>
            Earlier interface ·{" "}
            <a
              href={"/screens/" + p.id + ".webp"}
              target="_blank"
              rel="noopener noreferrer"
            >
              View full size <LuArrowUpRight />
            </a>
          </figcaption>
        </figure>
      )}
    </div>
  );
}
function Evidence({ p }: { p: Project }) {
  const url = github + "/" + p.repo;
  return (
    <div className="evidence">
      <h4>
        <LuWorkflow />
        System workflow
      </h4>
      <ol>
        {p.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h4>Implementation &amp; testing</h4>
      <p>{p.status}</p>
      {p.id === "talent" && <Screenshot p={p} />}
      <div className="proof">
        <a href={url + "/blob/main/" + p.code}>
          Source code <LuArrowUpRight />
        </a>
        {p.ci && (
          <a href={url + "/actions/runs/" + p.ci}>
            Passing CI run <LuArrowUpRight />
          </a>
        )}
        {p.report && (
          <a href={url + "/blob/main/" + p.report}>
            Report <LuArrowUpRight />
          </a>
        )}
        {p.demo && (
          <a href={p.demo}>
            {p.id === "apl" ? "Try threshold demo" : "Open app"}{" "}
            <LuArrowUpRight />
          </a>
        )}
      </div>
    </div>
  );
}
function Stack({ p }: { p: Project }) {
  return (
    <ul className="tags">
      {p.stack.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}
function Repo({ p }: { p: Project }) {
  return (
    <a
      className="repo"
      href={github + "/" + p.repo}
      aria-label={p.name + " on GitHub"}
    >
      <FaGithub /> GitHub <LuArrowUpRight />
    </a>
  );
}
export default function Projects() {
  return (
    <>
      <section className="block" id="projects">
        <div className="wrap">
          <div className="overline">Selected work</div>
          <div className="heading">
            <h2>Featured projects</h2>
            <a href="#more">
              {projects.length - 3} more projects <LuArrowDownIcon />
            </a>
          </div>
          <div className="feature">
            {projects.slice(0, 3).map((p, index) => (
              <article id={p.id} key={p.id}>
                <Diagram index={index} />
                <div className="card">
                  <div className="kicker">{p.area}</div>
                  <h3>{p.name}</h3>
                  <p>{p.summary}</p>
                  <Stack p={p} />
                  <div className="foot">
                    <Repo p={p} />
                    <details>
                      <summary>
                        Details <LuChevronDown />
                      </summary>
                      <Evidence p={p} />
                    </details>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="more" id="more">
            <div className="overline">Project library</div>
            <h2>
              Engineering <em>case studies</em>
            </h2>
            <p className="lede">
              Explore how each application works, which data it uses and how I
              tested it. Open a project to see the implementation and supporting
              material.
            </p>
            {projects.slice(3).map((p) => (
              <details id={p.id} key={p.id}>
                <summary>
                  <span>{p.name}</span>
                  <small>{p.area}</small>
                  <LuChevronDown />
                </summary>
                <div className={"extra" + (p.screen ? " has-screen" : "")}>
                  <div>
                    <h4>Project overview</h4>
                    <p>{p.summary}</p>
                    <p>{p.design}</p>
                    <Stack p={p} />
                    <Repo p={p} />
                  </div>
                  <Evidence p={p} />
                  {p.screen && <Screenshot p={p} />}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Applications />
    </>
  );
}
function LuArrowDownIcon() {
  return <LuArrowRight className="down" />;
}

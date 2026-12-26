import {
  LuArrowUpRight,
  LuChevronDown,
  LuArrowRight,
  LuWorkflow,
  LuDatabase,
  LuMessagesSquare,
  LuFileText,
  LuPlane,
  LuBuilding2,
  LuRoute,
  LuGitBranch,
  LuBrainCircuit,
  LuFileCheck2,
  LuUserRound,
  LuServer,
  LuLaptop,
  LuChartNoAxesColumn,
} from "react-icons/lu";
import { FaGithub } from "react-icons/fa";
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
function Evidence({ p }: { p: Project }) {
  const url = github + "/" + p.repo;
  return (
    <div className="evidence">
      <h4>
        <LuWorkflow />
        Workflow
      </h4>
      <ol>
        {p.flow.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h4>Implementation &amp; testing</h4>
      <p>{p.status}</p>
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
            <figcaption>
              Repository screenshot · earlier UI <LuArrowUpRight />
            </figcaption>
          </a>
        </figure>
      )}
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
            Open app <LuArrowUpRight />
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
              8 more projects <LuArrowDownIcon />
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
            <h3>More projects</h3>
            {projects.slice(3).map((p) => (
              <details id={p.id} key={p.id}>
                <summary>
                  <span>{p.name}</span>
                  <small>{p.area}</small>
                  <LuChevronDown />
                </summary>
                <div className="extra">
                  <div>
                    <p>{p.summary}</p>
                    <Stack p={p} />
                    <Repo p={p} />
                  </div>
                  <Evidence p={p} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="block" id="apps">
        <div className="wrap">
          <div className="overline">Interactive demos</div>
          <h2>Live applications</h2>
          <div className="apps">
            {projects
              .filter((p) => p.demo)
              .map((p, i) => {
                const Icon = [LuPlane, LuFileText, LuBuilding2, LuRoute][i];
                return (
                  <a key={p.id} href={p.demo}>
                    <Icon />
                    <h3>{p.name}</h3>
                    <p>
                      {
                        [
                          "Draft a travel itinerary",
                          "Tailor a sample résumé",
                          "Explore synthetic data",
                          "Compare route scenarios",
                        ][i]
                      }
                    </p>
                    <span>
                      {i === 3 ? "GitHub Pages" : "Streamlit"}{" "}
                      <LuArrowUpRight />
                    </span>
                  </a>
                );
              })}
          </div>
          <p className="note">
            Use sample inputs only. Travel Planner and Skill Matcher send
            requests to external providers. Live generation depends on provider
            availability.
          </p>
        </div>
      </section>
    </>
  );
}
function LuArrowDownIcon() {
  return <LuArrowRight className="down" />;
}

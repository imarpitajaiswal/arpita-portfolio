import {
  LuArrowUpRight,
  LuPlane,
  LuFileText,
  LuBuilding2,
  LuRoute,
  LuChartNoAxesCombined,
  LuFileSearch,
  LuMessagesSquare,
} from "react-icons/lu";
import { projects } from "@/lib/projects";
import RiskDemo from "./RiskDemo";
const demos = [
  {
    id: "rag",
    icon: LuMessagesSquare,
    host: "Vercel",
    action:
      "Explore the chat interface for Pinecone retrieval and Groq generation. If the backend is waking up, reopen the page after a minute.",
  },
  {
    id: "travel",
    icon: LuPlane,
    host: "Streamlit",
    action:
      "Enter a destination and travel dates to see how four agents assemble flight research, accommodation options and an itinerary.",
  },
  {
    id: "matcher",
    icon: LuFileText,
    host: "Streamlit",
    action:
      "Pair sample experience with a job description, review the suggested wording and export a tailored PDF.",
  },
  {
    id: "analyzer",
    icon: LuFileSearch,
    host: "Render",
    action:
      "Compare a fictional PDF resume with three role profiles using keyword weights and text similarity. Scores are illustrative.",
  },
  {
    id: "parcl",
    icon: LuBuilding2,
    host: "Streamlit",
    action:
      "Filter synthetic buyer records and see how property preferences and spending vary across simulated segments.",
  },
  {
    id: "supply",
    icon: LuChartNoAxesCombined,
    host: "Streamlit",
    action:
      "Explore how profit and margin differ across groups and compare the results of a discount scenario on synthetic orders.",
  },
  {
    id: "nassau",
    icon: LuRoute,
    host: "GitHub Pages",
    action:
      "Switch between recorded and screened shipping dates to see how a data quality rule changes route comparisons.",
  },
];
export default function Applications() {
  return (
    <section className="block" id="apps">
      <div className="wrap">
        <div className="overline">Hands-on demos</div>
        <h2>
          Live <em>applications</em>
        </h2>
        <p className="lede">
          Try the dispatch model below or open a hosted application to explore a
          workflow, change an input and inspect the result.
        </p>
        <RiskDemo />
        <div className="apps">
          {demos.map(({ id, icon: Icon, host, action }) => {
            const project = projects.find((p) => p.id === id);
            if (!project?.demo) return null;
            return (
              <a href={project.demo} key={id}>
                <Icon />
                <h3>{project.name}</h3>
                <p>{action}</p>
                <span>
                  Open on {host} <LuArrowUpRight />
                </span>
              </a>
            );
          })}
        </div>
        <p className="note">
          Use fictional examples in public demos. Some apps send inputs to
          external model providers and may need time to start.
        </p>
      </div>
    </section>
  );
}

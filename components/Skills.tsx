import {
  LuWorkflow,
  LuDatabase,
  LuChartNoAxesColumn,
  LuServer,
} from "react-icons/lu";
const groups = [
  {
    icon: LuWorkflow,
    name: "Agentic AI & LLM orchestration",
    example:
      "I use LangGraph to describe what each step can read, what it changes and when an agent should return control to a person. In the ERP workflow, a supervisor coordinates ledger and policy checks.",
    tools: ["LangGraph", "LangChain", "Groq", "Prompt engineering"],
  },
  {
    icon: LuDatabase,
    name: "Retrieval & data",
    example:
      "I use local embeddings and FAISS to search a single PDF, and Pinecone to retrieve context from an existing index. These projects separate passage retrieval from answer generation.",
    tools: [
      "FAISS",
      "Pinecone",
      "Hugging Face",
      "PostgreSQL",
      "SQL fundamentals",
    ],
  },
  {
    icon: LuChartNoAxesColumn,
    name: "Machine learning",
    example:
      "I turn order and customer records into features for classification, regression and clustering. I evaluate models on held-out data and show how a decision threshold changes the cost of missed cases.",
    tools: ["Python", "scikit-learn", "pandas", "NumPy", "Model evaluation"],
  },
  {
    icon: LuServer,
    name: "APIs & applications",
    example:
      "I connect Python models to browser interfaces using FastAPI, Flask and WebSockets. My projects include a Next.js chat interface with authenticated requests and Streamlit dashboards for exploring model results.",
    tools: [
      "FastAPI",
      "WebSockets",
      "Flask",
      "REST",
      "Streamlit",
      "Next.js",
      "Git",
      "Docker",
    ],
  },
];
export default function Skills() {
  return (
    <section className="block" id="skills">
      <div className="wrap">
        <div className="overline">Engineering toolkit</div>
        <h2>
          Technical <em>skills</em>
        </h2>
        <div className="groups">
          {groups.map(({ icon: Icon, name, example, tools }) => (
            <article key={name}>
              <h3>
                <Icon />
                {name}
              </h3>
              <p>{example}</p>
              <ul className="tags">
                {tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

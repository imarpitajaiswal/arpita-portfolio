const groups = [
  [
    "Generative AI",
    "LLM orchestration, LangGraph, LangChain, retrieval-augmented generation (RAG), prompt engineering",
  ],
  [
    "Retrieval & data",
    "FAISS, Pinecone, Hugging Face embeddings, PostgreSQL, SQL fundamentals",
  ],
  [
    "Machine learning",
    "Python, scikit-learn, pandas, NumPy, classification, regression, clustering, model evaluation",
  ],
  [
    "Application engineering",
    "FastAPI, WebSockets, REST APIs, Flask, Streamlit, Next.js, Git, Docker",
  ],
];
export default function Skills() {
  return (
    <section className="block" id="skills">
      <div className="wrap split">
        <div>
          <div className="overline">Toolkit</div>
          <h2>Technical skills</h2>
        </div>
        <div className="groups">
          {groups.map(([name, tools]) => (
            <article key={name}>
              <h3>{name}</h3>
              <p>{tools}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

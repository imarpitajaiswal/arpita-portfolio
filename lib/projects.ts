export const github = "https://github.com/imarpitajaiswal";
export const linkedin = "https://www.linkedin.com/in/imarpitajaiswal/";
export const email = "jaiswalarpita222@gmail.com";
export const resume = "/Arpita-Jaiswal-GenAI.pdf";

export type Project = {
  id: string;
  name: string;
  repo: string;
  area: string;
  summary: string;
  design?: string;
  stack: string[];
  flow: string[];
  status: string;
  code: string;
  ci?: string;
  demo?: string;
  screen?: [string, number, number];
  report?: string;
};

export const projects: Project[] = [
  {
    id: "eaios",
    name: "Enterprise AI Orchestration System",
    area: "LLM orchestration",
    repo: "eaios-orchestration-engine",
    summary:
      "A chat prototype that keeps conversations separate by user and session, with authenticated requests and in-memory checkpoints.",
    stack: ["Next.js", "FastAPI", "LangGraph", "PostgreSQL", "Groq"],
    flow: [
      "Next.js chat",
      "JWT validation",
      "Session lookup",
      "LangGraph + Groq",
    ],
    status:
      "The graph runs one model node. Authentication and chat tests use test doubles. Conversation memory resets on restart.",
    code: "backend/app/api/endpoints/chat.py",
    ci: "51938596119",
  },
  {
    id: "erp",
    name: "Enterprise ERP Reconciliation Swarm",
    area: "Agentic AI",
    repo: "enterprise-erp-reconciliation-swarm",
    summary:
      "A supervisor routes invoice checks between a SQL ledger and a policy search, then assembles evidence for a human reviewer.",
    stack: ["LangGraph", "SQLAlchemy", "Pinecone", "FastAPI"],
    flow: ["Supervisor", "Ledger lookup", "Policy retrieval", "Manual review"],
    status:
      "Synthetic invoices and mocked external services in tests. The workflow leaves approval decisions to a person.",
    code: "app/agents/graph.py",
    ci: "51938600448",
  },
  {
    id: "talent",
    name: "AI Talent Engine",
    area: "Conversational AI",
    repo: "ai-talent-engine",
    summary:
      "A three-question practice interview that streams prompts over a WebSocket and combines feedback across answers.",
    stack: ["Python", "LangGraph", "FastAPI", "WebSockets", "Groq"],
    flow: ["WebSocket", "Evaluate answer", "Next question", "Aggregate scores"],
    status:
      "Interview tests mock model calls and check the three-turn flow. Scores are practice feedback, with no hiring validation.",
    code: "app/agent/scoring.py",
    ci: "51938597987",
    screen: [
      "Interview simulator showing example feedback and scores",
      1440,
      1440,
    ],
  },
  {
    id: "rag",
    design:
      "I separated retrieval from generation so each stage can be examined independently. Pinecone supplies the context for a question, then a Groq-hosted model drafts an answer from the retrieved text.",
    name: "Enterprise Agentic RAG",
    area: "Retrieval",
    repo: "enterprise-agentic-rag",
    summary:
      "A FastAPI WebSocket takes a question through a two-step LangGraph pipeline for context retrieval and answer generation.",
    stack: ["LangGraph", "Pinecone", "FastAPI", "Groq", "Docker"],
    flow: ["Question", "Pinecone search", "Groq generation", "WebSocket reply"],
    status:
      "The hosted chat connected to its WebSocket backend. The repository also includes a manual test client. Answer quality and live generation remain unverified.",
    code: "app/agent/graph.py",
    demo: "https://enterprise-agentic-rag.vercel.app/",
    screen: [
      "RAG interface with a sample question and generated answer",
      980,
      1440,
    ],
  },
  {
    id: "travel",
    design:
      "Each agent adds to the same travel plan. The flight tool looks up a route using airport codes, the hotel step searches the web, and two further steps turn those results into an itinerary.",
    name: "AI Travel Planner",
    area: "Agent workflows",
    repo: "ai-travel-planner",
    summary:
      "Four sequential agents research flight status and hotels, draft a day-by-day itinerary and combine the results into a travel plan.",
    stack: ["LangGraph", "Streamlit", "PostgreSQL", "Tavily", "Groq"],
    flow: ["Flight status", "Hotel research", "Itinerary", "Final plan"],
    status:
      "Provider-dependent prototype. Flight status does not establish fares or booking availability. Live generation is unverified.",
    code: "main.py",
    demo: "https://arpita-ai-travel.streamlit.app/",
    screen: [
      "Earlier travel planning interface with a trip request field",
      1440,
      835,
    ],
  },
  {
    id: "matcher",
    design:
      "The input pairs a job description with the applicant’s own experience. The model drafts a revision, and a separate PDF generator handles the page layout. Applicants can review the wording for accuracy.",
    name: "Skill Matcher AI",
    area: "Résumé tooling",
    repo: "Skill-Matcher-AI",
    summary:
      "Compares experience with a job description and drafts tailored résumé content for PDF export.",
    stack: ["Python", "Streamlit", "Groq", "ReportLab"],
    flow: ["Sample experience", "Job description", "Groq draft", "PDF export"],
    status:
      "Live generation is unverified. Use fictional inputs because text goes to an external model. No ATS ranking guarantee.",
    code: "app.py",
    demo: "https://skill-matcher-ai.streamlit.app/",
    screen: [
      "Earlier résumé builder with applicant and experience fields",
      1440,
      745,
    ],
  },
  {
    id: "docs",
    design:
      "I split the uploaded document into overlapping passages before embedding them. This lets the application search for relevant sections locally and send only the selected passages with the question.",
    name: "Enterprise Document Intelligence",
    area: "Document search",
    repo: "enterprise-doc-intelligence",
    summary:
      "Answers questions about one PDF by retrieving up to three passages with local embeddings and sending that context to Groq.",
    stack: ["LangChain", "FAISS", "Hugging Face", "Groq", "Streamlit"],
    flow: ["PDF chunks", "Local embeddings", "FAISS retrieval", "Groq answer"],
    status:
      "Single-document prototype. The repository includes example outputs. Automated processor tests are still pending.",
    code: "src/document_processor.py",
    screen: ["PDF upload and a generated document summary", 1440, 812],
  },
  {
    id: "parcl",
    design:
      "A buyer-level view makes it possible to compare purchase patterns across groups. Filters narrow the records behind the charts, so a viewer can see how the mix changes across segments.",
    name: "Parcl Real Estate Intelligence",
    area: "Buyer segmentation",
    repo: "Parcl-Real-Estate-Intelligence-Demo",
    summary:
      "An interactive dashboard for comparing buyer groups, property transactions and spending concentration.",
    stack: ["Python", "pandas", "Streamlit", "Plotly"],
    flow: ["Demo records", "Buyer filters", "Group summaries", "Dashboard"],
    status:
      "The public dashboard uses synthetic records and simulated segment labels. The internship clustering analysis is documented separately.",
    code: "app.py",
    demo: "https://parcl-real-estate-intelligence.streamlit.app/",
  },
  {
    id: "supply",
    design:
      "I calculate group totals and margins before applying a discount scenario. Keeping the baseline visible lets a viewer distinguish the original figures from the simulated revenue and profit.",
    name: "Supply Chain Profitability Intelligence",
    area: "Decision analytics",
    repo: "Supply-Chain-Profitability-Intelligence",
    summary:
      "Compares profit and margin across customer groups and explores how a uniform discount could change both measures.",
    stack: ["Python", "pandas", "Streamlit", "Plotly"],
    flow: [
      "Synthetic orders",
      "Group totals",
      "Discount scenario",
      "Margin comparison",
    ],
    status:
      "Interactive scenario analysis on synthetic demonstration data. The repository includes data validation scripts.",
    code: "app_v2.py",
    demo: "https://supply-chain-profitability-intelligence.streamlit.app/",
  },
  {
    id: "apl",
    design:
      "The pipeline groups line items by order and checks for conflicting values before fitting the models. A dispatcher can adjust the cutoff to balance review capacity against the risk of missing a delay.",
    name: "APL Late Delivery Risk",
    area: "Predictive ML",
    repo: "apl-late-delivery-risk",
    summary:
      "Compares three classifiers and shows how changing the review threshold affects missed delays and the size of the review queue.",
    stack: ["Python", "scikit-learn", "pandas", "Streamlit"],
    flow: [
      "Order features",
      "Train / test split",
      "Three classifiers",
      "Review threshold",
    ],
    status:
      "1,200 synthetic orders, including 240 held out for evaluation. Unit tests cover grouping, conflicting records and threshold behavior.",
    code: "risk.py",
    demo: "#risk-demo",
    report: "docs/Research-Paper.pdf",
  },
  {
    id: "nassau",
    design:
      "I flag suspicious dates before summarising the intervals by route. Keeping the recorded and screened views separate shows how much of a ranking depends on the treatment of individual records.",
    name: "Nassau Shipping Routes",
    area: "Route analytics",
    repo: "nassau-shipping-routes",
    summary:
      "Investigates unusual order-to-ship intervals and compares route rankings across recorded, screened and scenario data.",
    stack: ["Python", "pandas", "Streamlit", "JavaScript"],
    flow: [
      "Case records",
      "Date audit",
      "Scenario comparison",
      "Route dashboard",
    ],
    status:
      "Case study with automated checks for dates, thresholds, totals and geography. Scenario values are assumptions.",
    code: "routes.py",
    demo: "https://imarpitajaiswal.github.io/nassau-shipping-routes/",
    report: "docs/research-paper.pdf",
  },
  {
    id: "analyzer",
    name: "AI Resume Analyzer",
    repo: "ai-resume-analyzer",
    area: "Text similarity",
    summary:
      "Compares the text of a sample PDF with three built-in job profiles and highlights matching skills.",
    design:
      "The application extracts text from a PDF, checks a weighted list of keywords and uses TF-IDF vectors to compare the document with each job profile.",
    stack: ["Python", "Flask", "PyPDF2", "scikit-learn"],
    flow: [
      "PDF text",
      "Keyword matching",
      "TF-IDF vectors",
      "Cosine similarity",
    ],
    status:
      "The interface accepts PDFs. The comparison is a heuristic and has not been validated against hiring outcomes. Use fictional documents only.",
    code: "main.py",
    demo: "https://ai-resume-analyzer-m12n.onrender.com/",
  },
];

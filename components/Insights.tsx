const insights = [
  {
    title: "From Real Estate Transactions to Buyer Intelligence",
    date: "Nov 2026",
    category: "Machine learning",
    excerpt:
      "How I turned property records into buyer features, compared clustering methods and separated research findings from a synthetic dashboard demo.",
    link: "https://imarpitajaiswal.medium.com/from-real-estate-transactions-to-buyer-intelligence-building-an-end-to-end-machine-learning-and-cdf92e510a8a",
  },
  {
    title: "Supply Chain Profitability Intelligence",
    date: "Nov 2026",
    category: "Analytics",
    excerpt:
      "Why leading in profit and leading in margin can mean different things, and how I explored both in a Streamlit dashboard.",
    link: "https://imarpitajaiswal.medium.com/supply-chain-profitability-intelligence-building-an-interactive-analytics-framework-with-python-5a5de30c4676",
  },
];
import { LuArrowUpRight } from "react-icons/lu";
import { github, projects } from "@/lib/projects";

export default function Insights() {
  const papers = projects
    .filter((p) => p.report)
    .map((p) => ({
      title: p.name,
      category: "Project report",
      date: "PDF",
      link: github + "/" + p.repo + "/blob/main/" + p.report,
      excerpt: p.summary,
    }));
  return (
    <section className="block" id="writing">
      <div className="wrap">
        <div className="overline">Writing</div>
        <h2>Research &amp; technical articles</h2>
        <div className="writing">
          {[...insights, ...papers].map((t) => (
            <a key={t.link} href={t.link}>
              <small>
                {t.date === "PDF" ? "Research PDF" : "Medium · " + t.date}
              </small>
              <h3>
                {t.title} <LuArrowUpRight />
              </h3>
              <p>{t.excerpt}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

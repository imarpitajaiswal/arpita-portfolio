const insights = [
  {
    title: "From Real Estate Transactions to Buyer Intelligence",
    date: "Nov 2026",
    category: "Machine learning",
    excerpt:
      "I grouped property transactions by buyer and compared K-means with hierarchical clustering. The article explains which patterns came from the analysis and which labels were simulated for the public demo.",
    link: "https://imarpitajaiswal.medium.com/from-real-estate-transactions-to-buyer-intelligence-building-an-end-to-end-machine-learning-and-cdf92e510a8a",
  },
  {
    title: "Supply Chain Profitability Intelligence",
    date: "Nov 2026",
    category: "Analytics",
    excerpt:
      "A customer group can generate the most profit and still have a lower margin. I used Python and Streamlit to compare the two measures and explore what happens when the same discount applies to every order.",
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
      excerpt:
        p.id === "apl"
          ? "How many late shipments can a team catch with a limited review queue? I compare three classifiers and examine the trade-off between false alarms and missed delays on synthetic orders."
          : "A route can look unusually fast when shipping dates are inconsistent. I compare rankings across the original records, a screened dataset and a separate scenario to show where the conclusions change.",
    }));
  return (
    <section className="block" id="writing">
      <div className="wrap">
        <div className="overline">Writing</div>
        <h2>
          Research &amp; <em>technical articles</em>
        </h2>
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

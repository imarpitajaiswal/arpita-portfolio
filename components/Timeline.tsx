const timelineData = [
  {
    year: "Aug – Dec 2026",
    title: "Machine Learning Intern",
    organization: "Unified Mentor Private Limited",
    description:
      "Built delivery risk, route analysis, segmentation and profitability projects. Documented the assumptions behind models and dashboards.",
  },
  {
    year: "Jun – Jul 2026",
    title: "Python Development Intern",
    organization: "QSkill",
    description:
      "Built a Flask sentiment API, a regression model on synthetic housing data and a Gemini assistant with search tools.",
  },
  {
    year: "Jan – Jul 2026",
    title: "AI/ML Intern",
    organization: "QSkill",
    description:
      "Trained a logistic regression classifier on Iris data using stratified sampling and feature scaling. Evaluated predictions on a held-out set.",
  },
  {
    year: "2023 – 2025",
    title: "Master of Computer Applications",
    organization: "Amity University Online",
    description: "Artificial Intelligence and Machine Learning · CGPA 8.50/10",
  },
  {
    year: "2020 – 2023",
    title: "B.A. Programme",
    organization: "Kalindi College, University of Delhi",
    description: "Computer Applications and Mathematics · CGPA 8.56/10",
  },
];
export default function Timeline() {
  return (
    <section id="experience" className="block">
      <div className="wrap">
        <div className="overline">Background</div>
        {["Internship experience", "Education"].map((label, i) => (
          <div
            key={label}
            className="timeline"
            id={i ? "education" : undefined}
          >
            <h2>{label}</h2>
            <div>
              {(i ? timelineData.slice(3) : timelineData.slice(0, 3)).map(
                (t) => (
                  <article key={t.title}>
                    <small>{t.year}</small>
                    <h3>{t.title}</h3>
                    <strong>{t.organization}</strong>
                    <p>{t.description}</p>
                  </article>
                ),
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

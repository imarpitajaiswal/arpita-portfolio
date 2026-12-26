const timelineData = [
  {
    year: "Aug – Dec 2026",
    title: "Machine Learning Intern",
    organization: "Unified Mentor Private Limited",
    description:
      "I compared three delivery risk classifiers and explored how the review threshold changes the number of missed delays. I also investigated unusual shipping dates, analysed customer segments and built dashboards to compare profit with margin.",
  },
  {
    year: "Jun – Jul 2026",
    title: "Python Development Intern",
    organization: "QSkill",
    description:
      "I built a Flask API for sentiment analysis, connected a Gemini assistant to web search through function calling and trained a regression model on synthetic housing data. I evaluated the model on held-out examples using RMSE and R².",
  },
  {
    year: "Jan – Jul 2026",
    title: "AI/ML Intern",
    organization: "QSkill",
    description:
      "I built a classification pipeline for the Iris dataset. I used a stratified split to preserve the mix of classes, scaled the features and evaluated logistic regression predictions on held-out examples.",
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
            <h2>
              {i ? (
                label
              ) : (
                <>
                  Internship <em>experience</em>
                </>
              )}
            </h2>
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

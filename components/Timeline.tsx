import {
  LuChartNoAxesColumn,
  LuCodeXml,
  LuNetwork,
  LuGraduationCap,
} from "react-icons/lu";

const internships = [
  {
    year: "Aug – Dec 2026",
    title: "Machine Learning Intern",
    organization: "Unified Mentor Private Limited",
    icon: LuChartNoAxesColumn,
    description:
      "I compared three classifiers on synthetic shipment data to see how review thresholds affected missed delays. I also investigated shipping date anomalies, analysed customer segments and built dashboards to compare profit and margin.",
  },
  {
    year: "Jun – Jul 2026",
    title: "Python Development Intern",
    organization: "QSkill",
    icon: LuCodeXml,
    description:
      "I built a Flask API for sentiment analysis and connected a Gemini assistant to web search through function calling. I also trained a regression model on synthetic housing data and evaluated it on held-out examples using RMSE and R².",
  },
  {
    year: "Jan – Jul 2026",
    title: "AI/ML Intern",
    organization: "QSkill",
    icon: LuNetwork,
    description:
      "I built a classification pipeline for the Iris dataset. I used a stratified split to preserve the mix of classes, scaled the input features and evaluated how well logistic regression classified flowers in a held-out test set.",
  },
];

const education = [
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
        <h2>
          Internship <em>experience</em>
        </h2>
        <div className="groups internships">
          {internships.map(
            ({ year, title, organization, description, icon: Icon }) => (
              <article key={title}>
                <small>
                  <Icon aria-hidden="true" />
                  {year}
                </small>
                <h3>{title}</h3>
                <strong>{organization}</strong>
                <p>{description}</p>
              </article>
            ),
          )}
        </div>
        <section id="education">
          <h2>Education</h2>
          <div className="groups">
            {education.map(({ year, title, organization, description }) => (
              <article key={title}>
                <small>
                  <LuGraduationCap aria-hidden="true" />
                  {year}
                </small>
                <h3>{title}</h3>
                <strong>{organization}</strong>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}

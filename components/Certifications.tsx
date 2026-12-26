import { LuAward } from "react-icons/lu";
const certificates = [
  {
    title: "Discovering the Autonomous Enterprise",
    issuer: "SAP Learning",
    date: "May 2026",
  },
  {
    title: "Introducing SAP Joule for Consultants",
    issuer: "SAP Learning",
    date: "May 2026",
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    issuer: "Internshala Trainings",
    date: "2026",
  },
  {
    title: "Programming in Python with AI",
    issuer: "Internshala Trainings",
    date: "2026",
  },
];
export default function Certifications() {
  return (
    <section className="block" id="certifications">
      <div className="wrap">
        <div className="overline">Continuing education</div>
        <h2>Certifications</h2>
        <div className="certs">
          {certificates.map((c) => (
            <article key={c.title}>
              <LuAward />
              <h3>{c.title}</h3>
              <p>
                {c.issuer} · {c.date}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

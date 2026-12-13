import "../styles/Education.css";
import education from "../data/education";
import SectionHeading from "./SectionHeading";

function Education() {
  return (
    <section id="education" className="education">
      <SectionHeading
        eyebrow="Education"
        title="Academic Background"
        subtitle="My academic journey from school to a B.Tech in AI & Data Science."
      />

      <div className="edu-grid">
        {education.map((item) => (
          <div key={item.id} className="edu-card">
            <span className="edu-level">{item.level}</span>
            <h3>{item.title}</h3>
            <p className="edu-institute">{item.institute}</p>
            <div className="edu-meta">
              <span>{item.score}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;

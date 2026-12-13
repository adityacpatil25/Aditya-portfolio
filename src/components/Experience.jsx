import SectionHeading from "./SectionHeading";
import "../styles/Experience.css";
import experience from "../data/experience";

function Experience() {
  return (
    <section id="experience" className="experience">
      <SectionHeading
  eyebrow="Experience"
  title="Hands-On Industry and Leadership Experience"
/>

      <div className="timeline">
        {experience.map((item) => (
          <div key={item.id} className="timeline-item">
            <h3>{item.role}</h3>
            <p className="timeline-company">{item.company}</p>
            <p className="timeline-period">{item.period}</p>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
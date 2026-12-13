import "../styles/Skills.css";
import skills from "../data/skills";

function Skills() {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Skills</h2>

      {skills.map((group) => (
        <div key={group.category} className="skill-group">
          <h3>{group.category}</h3>
          <div className="skill-tags">
            {group.items.map((item) => (
              <span key={item} className="skill-tag">{item}</span>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;
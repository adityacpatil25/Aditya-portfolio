import SectionHeading from "./SectionHeading";
import "../styles/Certifications.css";
import certifications from "../data/certifications";

function Certifications() {
  return (
    <section id="certifications" className="certifications">
      <SectionHeading
  eyebrow="Learning"
  title="Certifications & Achievements"
  subtitle="Continuous learning across generative AI, machine learning and cloud fundamentals."
/>

      <div className="cert-grid">
        {certifications.map((cert) => (
          <div key={cert.id} className="cert-card">
            <h3>{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
            {cert.date && <p className="cert-date">{cert.date}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;
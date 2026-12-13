import "../styles/About.css";
import SectionHeading from "./SectionHeading";
import PixelPortrait from "./PixelPortrait";

const focusAreas = [
  {
    icon: "🖥️",
    title: "Full-Stack Development",
    text: "End-to-end web applications using the MERN stack: React.js, Node.js, Express.js and MongoDB.",
  },
  {
    icon: "🔐",
    title: "Secure Authentication",
    text: "JWT-based authentication with role-based access control.",
  },
  {
    icon: "🔌",
    title: "API Development & Testing",
    text: "REST APIs built with Node.js and Express, tested with Postman.",
  },
  {
    icon: "🧠",
    title: "Problem Solving",
    text: "Strong foundation in Data Structures, Algorithms and OOP.",
  },
];

function About() {
  return (
    <section id="about" className="about">
      <SectionHeading
        eyebrow="About Me"
        title="Turning Real-World Problems into Reliable Software"
        subtitle="A snapshot of my background, skills and approach to development."
      />

      <div className="about-top">
        <div className="about-photo-wrap">
          <PixelPortrait />
        </div>

        <p className="about-text">
          Final-year B.Tech Artificial Intelligence &amp; Data Science student
          (CGPA 7/10) and Full Stack Developer with hands-on experience building
          full-stack web applications using the MERN stack (React.js, Node.js,
          Express.js, MongoDB), JavaScript and SQL. Skilled in implementing
          secure JWT-based authentication with role-based access and testing
          APIs with Postman. Strong foundation in Data Structures &amp;
          Algorithms and OOP, with a drive to turn real-world problems into
          reliable, production-ready software.
        </p>
      </div>

      <h3 className="about-subheading">What I&apos;m Focused On</h3>
      <div className="focus-grid">
        {focusAreas.map((area) => (
          <div key={area.title} className="focus-item">
            <span className="focus-icon">{area.icon}</span>
            <h4>{area.title}</h4>
            <p>{area.text}</p>
          </div>
        ))}
      </div>

      <h3 className="about-subheading">Quick Facts</h3>
      <div className="about-cards">
        <div className="about-card">
          <h3>Experience</h3>
          <p>Web Development Intern</p>
          <p>Revolution IT, Kolhapur</p>
          <p>May 2025 – Jun 2025</p>
        </div>

        <div className="about-card">
          <h3>Location</h3>
          <p>Miraj, Maharashtra, India</p>
          <p>adityacpatil25@gmail.com</p>
        </div>
      </div>
    </section>
  );
}

export default About;

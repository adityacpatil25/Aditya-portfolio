import "../styles/Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hello, I&apos;m</p>

        <h1 className="hero-name">Aditya Patil</h1>

        <div className="hero-label">Full Stack Developer</div>

        <p className="hero-text">
          Final-year B.Tech student in AI &amp; Data Science, building
          responsive, API-driven web applications with React, Node.js and
          AI-powered features.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-btn">View My Work</a>
          <a
            href="/Aditya_Patil_Resume.pdf"
            download="Aditya_Patil_Resume.pdf"
            className="hero-btn hero-btn-filled"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
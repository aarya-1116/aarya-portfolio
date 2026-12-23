
import profileImage from "../assets/profile.jpeg";

function About() {
  return (
    <section className="about section-light" id="about">
      <div className="about-layout">

        {/* LEFT: PORTRAIT */}
        <div className="about-portrait">
          <div className="portrait-circle"></div>

          <div className="portrait-frame">
            <img src={profileImage} alt="Portrait" />
            <div className="portrait-outline"></div>
          </div>

          <span className="portrait-star">✳︎</span>
          <span className="portrait-botanical">❧</span>

          <p className="portrait-caption">
            Dream. Build. Grow.
          </p>
        </div>

        {/* RIGHT: INTRODUCTION */}
        <div className="about-details">
          <p className="eyebrow">01 / ABOUT ME</p>

          <h2>
            Hi, I'm <span>Aarya.</span>
          </h2>

          <h3 className="about-subtitle">
            A Computer Science student, developer,
            and lifelong learner.
          </h3>

          <div className="about-divider"></div>

          <p className="about-text">
            I'm interested in building meaningful software,
            solving real-world problems, and exploring how
            technology can turn ideas into practical solutions.
            I enjoy understanding how things work and finding
            better ways to approach challenges.
          </p>

          <p className="about-text">
            Currently, I'm strengthening my foundations in
            Java, data structures and algorithms, and software
            development while exploring new areas like
            Machine Learning.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="highlight-icon">⌘</span>
              <span>Build<br />Projects</span>
            </div>

            <div className="about-highlight">
              <span className="highlight-icon highlight-star"></span>
              <span>Solve<br />Problems</span>
            </div>

            <div className="about-highlight">
              <span className="highlight-icon">↗</span>
              <span>Keep<br />Learning</span>
            </div>
          </div>

          <a href="#contact" className="about-contact">
            Get in Touch ↗
          </a>
        </div>

      </div>

      <span className="about-decoration">✳︎</span>
    </section>
  );
}

export default About;

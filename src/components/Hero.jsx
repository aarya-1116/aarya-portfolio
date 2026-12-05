function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <p className="eyebrow">
          COMPUTER SCIENCE STUDENT · DEVELOPER IN PROGRESS
        </p>

        <h1>
          Hello, I'm <span>Aarya.</span>
        </h1>

        <h2>
          Exploring ideas.
          <br />
          <em>Creating possibilities.</em>
        </h2>

        <div className="hero-lower">
          <p className="hero-description">
            I enjoy solving problems, building useful applications,
            and understanding how things work behind the scenes.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work ↗
            </a>

            <a href="#about" className="secondary-button">
              A little about me ↓
            </a>
          </div>
        </div>

      </div>

      <div className="hero-decoration">
        <div className="sun-glow"></div>
        <div className="sun"></div>
        <div className="sun-line"></div>

        <p>CURIOUS BY NATURE · BUILT TO EXPLORE</p>
      </div>

      <div className="hero-footer">
        <span>JAVA · PROBLEM SOLVING · WEB DEVELOPMENT</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
}

export default Hero;
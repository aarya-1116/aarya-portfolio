function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="eyebrow">COMPUTER SCIENCE STUDENT · DEVELOPER IN PROGRESS</p>

        <h1>
          Hello, I'm <span>Aarya Mishra</span>
          <br />
          Exploring ideas.
          <br />
          Creating possibilities.
        </h1>

        <p className="hero-description">
          I enjoy solving problems, building useful applications, and
          understanding how things work behind the scenes.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="button-primary">Explore my work ↗</a>
          <a href="#about" className="button-secondary">A little about me ↓</a>
        </div>
      </div>

      <div className="hero-art">
        <div className="hero-sun"></div>
        <div className="hero-circle circle-one"></div>
        <div className="hero-circle circle-two"></div>
        <p className="art-caption">CURIOUS BY NATURE.<br />BUILT TO EXPLORE.</p>
      </div>

      <div className="hero-bottom">
        <span>JAVA · PROBLEM SOLVING · WEB DEVELOPMENT</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>
    </section>
  );
}

export default Hero;
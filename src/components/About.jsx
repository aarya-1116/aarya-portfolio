function About() {
  return (
    <section className="about section-light" id="about">
      <div className="section-heading">
        <p className="eyebrow">01 / A LITTLE INTRODUCTION</p>
        <h2>More than just <span>code.</span></h2>
      </div>

      <div className="about-content">
        <div className="about-main">
          <p className="about-lead">
            I'm a Computer Science student who likes turning ideas into
            practical solutions.
          </p>

          <p>
            My interests lie in problem-solving, backend development, and
            exploring new technologies. I enjoy understanding the logic
            behind an application just as much as seeing it come to life.
          </p>

          <p>
            Currently, I'm strengthening my foundations in Java, data
            structures and algorithms, and modern web development while
            building projects that solve real-world problems.
          </p>
        </div>

        <div className="about-note">
          <span className="note-number">A NOTE TO SELF</span>
          <p>
            Stay curious. Keep building. Never stop asking why.
          </p>
          <span className="note-decoration">✳</span>
        </div>
      </div>
    </section>
  );
}

export default About;
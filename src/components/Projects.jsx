const projects = [
  {
    number: "01",
    name: "Zarans",
    category: "REAL ESTATE WEBSITE",
    description:
      "A website for a real estate project, designed to showcase plots and make it easier for potential buyers to enquire and schedule site visits.",
    technologies: ["React", "Spring Boot", "MySQL"],
    link: "https://zarans.world",
    linkText: "Visit website"
  },
  
  {
    number: "02",
    name: "Avysure",
    category: "TOURISM PROJECT",
    description:
      "A project in the tourism domain, built as part of my journey exploring technology and practical problem-solving.",
    technologies: ["Java", "Spring Boot", "MySQL"],
    link: "https://tour-genie-2q8x.vercel.app/",
    linkText: "Visit project"
  },
  {
    number: "03",
    name: "PreServe",
    category: "HACKATHON PROJECT",
    description:
      "A food-waste reduction platform focused on helping small shopkeepers manage inventory, track expiry dates, and make better use of products nearing expiry.",
    technologies: ["Java", "Spring Boot", "MySQL"],
    link: "https://github.com/aarya-1116/preserve",
    linkText: "Visit project"
  }
];

function Projects() {
  return (
    <section className="projects-section section-light" id="projects">
      <div className="section-heading">
        <p className="eyebrow">03 / THINGS I'VE BUILT</p>
        <h2>Ideas turned into <span>projects.</span></h2>
        <p className="section-description">
          A collection of things I've worked on, learned from, and built
          along the way.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-card-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>

            <h3>{project.name}</h3>
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                {project.linkText} ↗
              </a>
            ) : (
              <span className="project-link project-link-muted">
                Details coming soon
              </span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
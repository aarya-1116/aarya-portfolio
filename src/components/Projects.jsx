
import zaransImage from "../assets/zarans.png";
import avysureImage from "../assets/avysure.png";
import preserveImage from "../assets/preserve.png";

const projects = [
  {
    number: "01",
    name: "Zarans",
    category: "REAL ESTATE WEBSITE",
    description:
      "A website for a real estate project, designed to showcase plots and make it easier for potential buyers to enquire and schedule site visits.",
    technologies: ["React", "Spring Boot", "MySQL"],
    image: zaransImage,
    liveLink: "https://zarans.world",
    githubLink: "",
  },
  {
    number: "02",
    name: "Avysure",
    category: "TOURISM PROJECT",
    description:
      "A tourism-domain project built to explore practical problem-solving and application development.",
    technologies: ["Java", "Spring Boot", "MySQL"],
    image: avysureImage,
    liveLink: "https://tour-genie-2q8x.vercel.app/",
    githubLink: "",
  },
  {
    number: "03",
    name: "PreServe",
    category: "HACKATHON PROJECT",
    description:
      "A food-waste reduction platform focused on helping small shopkeepers manage inventory, track expiry dates, and make better use of products nearing expiry.",
    technologies: ["Java", "Spring Boot", "MySQL"],
    image: preserveImage,
    liveLink: "https://preserve-production.up.railway.app",
    githubLink: "https://github.com/aarya-1116/preserve",
  },
];

function Projects() {
  return (
    <section className="projects-section section-light" id="projects">
      <div className="section-heading">
        <p className="eyebrow">03 / SELECTED WORK</p>
        <h2>
          Things I've <span>created.</span>
        </h2>
        <p className="section-description">
          A few ideas that made their way from imagination into working
          applications.
        </p>
      </div>

      <div className="featured-projects">
        {projects.map((project, index) => (
          <article
            className={`featured-project ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
            key={project.number}
          >
            <div className="project-visual">
              <img src={project.image} alt={`${project.name} website preview`} />
              <span className="visual-number">{project.number}</span>
            </div>

            <div className="project-info">
              <p className="project-category">{project.category}</p>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="project-live"
                >
                  Live website ↗
                </a>

                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noreferrer"
                    className="project-source"
                  >
                    Source code ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;

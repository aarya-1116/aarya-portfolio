import zaransImage from "../assets/zarans.png";
import avysureImage from "../assets/avysure.png";
import preserveImage from "../assets/preserve.png";

const otherProjects = [
  {
    number: "02",
    name: "Avysure",
    category: "TOURISM PROJECT",
    description:
      "Avysure is a tourism and travel-safety platform focused on India's Seven Sister States, designed to help travellers explore the North East with greater awareness and confidence. My contribution was implementing a geofencing-based weather alert feature using the Haversine formula to calculate the distance between a traveller and predefined locations. Integrated with the OpenWeather API, the feature checks weather conditions and triggers alerts when travellers enter a specified radius around locations experiencing adverse weather. The platform also includes SOS assistance and itinerary planning.",
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Geofencing",
      "Haversine Formula",
      "OpenWeather API",
    ],
    image: avysureImage,
    liveLink: "https://tour-genie-2q8x.vercel.app/",
    githubLink: "",
  },
  {
    number: "03",
    name: "PreServe",
    category: "HACKATHON PROJECT",
    description:
      "PreServe is a food-waste reduction and inventory management platform inspired by conversations with shopkeepers, from small local stores to larger businesses. Through these interactions, we identified two major challenges: food wastage caused by expired products and the high cost of existing inventory management systems, which often makes them inaccessible to smaller retailers. We built a platform that tracks products nearing expiry and provides actionable suggestions to help shopkeepers reduce wastage and manage inventory more effectively. The project is being developed further with the vision of creating an affordable, practical inventory management solution.",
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

      {/* FEATURED CASE STUDY — ZARANS */}
      <article className="zarans-case-study">
        <div className="zarans-hero">
          <div className="zarans-intro">
            <div className="zarans-overline">
              <span className="zarans-dot"></span>
              <span>01 / FEATURED PROJECT</span>
              <span className="zarans-overline-line"></span>
              <span>REAL ESTATE</span>
            </div>

            <h3 className="zarans-title">
              Zarans<span>.</span>
            </h3>

            <p className="zarans-tagline">
              A modern platform for a better tomorrow.
            </p>

            <p className="zarans-story">
              They needed a website that could showcase their plotted
              development project and make it easier for prospective buyers
              to get in touch and schedule a site visit. I reached out with
              this idea and built the website as a solution.
            </p>

            <div className="zarans-actions">
              <a
                href="https://zarans.world"
                target="_blank"
                rel="noreferrer"
                className="zarans-live-button"
              >
                View Live Project ↗
              </a>

              <a href="#zarans-details" className="zarans-read-link">
                Read Case Study
              </a>
            </div>
          </div>

          <div className="zarans-showcase">
            <div className="zarans-sun"></div>
            <img
            src={zaransImage}
            alt="The City Zarans website displayed across devices"
            className="zarans-showcase-image"/>
            <span className="zarans-sparkle">✳︎</span>
            </div>
          </div>

        <div className="zarans-details" id="zarans-details">
          <div className="zarans-detail">
            <span className="zarans-detail-icon">!</span>
            <h4>The Problem</h4>
            <p>
              Zarans needed an elegant, functional website to highlight its
              plotted development and help potential buyers easily enquire
              and schedule site visits.
            </p>
          </div>

          <div className="zarans-detail">
            <span className="zarans-detail-icon">✳︎</span>
            <h4>The Approach</h4>
            <p>
              I took the initiative to build a responsive website, shaping
              its visual identity and developing the frontend, backend
              integration, and site-visit enquiry workflow.
            </p>
          </div>

          <div className="zarans-detail">
            <span className="zarans-detail-icon">↗</span>
            <h4>The Impact</h4>
            <p>
              Optimisation improved the site-visit scheduling workflow by
              approximately <strong>80%</strong>. The website currently
              receives around <strong>100 visitors per week</strong>.
            </p>
          </div>

          <div className="zarans-detail zarans-stack">
            <h4>Tech Stack</h4>
            <div className="zarans-tech">
              <span>React</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
            </div>
          </div>
        </div>

        <div className="zarans-closing">
          <span>Turning ideas into impactful digital experiences.</span>
          <span className="zarans-closing-star">✳︎</span>
        </div>
      </article>

      {/* OTHER PROJECTS */}
      <div className="other-projects-heading">
        <p className="eyebrow">MORE EXPLORATIONS</p>
        <h3>Other projects I've <span>worked on.</span></h3>
      </div>

      <div className="featured-projects">
        {otherProjects.map((project, index) => (
          <article
            className={`featured-project ${
              index % 2 !== 0 ? "reverse" : ""
            }`}
            key={project.number}
          >
            <div className="project-visual">
              <img
                src={project.image}
                alt={`${project.name} website preview`}
              />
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
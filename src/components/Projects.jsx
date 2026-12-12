
import zaransImage from "../assets/zarans.png";
import avysureImage from "../assets/avysure.png";
import preserveImage from "../assets/preserve.png";

const projects = [
  {
    number: "01",
    name: "Zarans",
    category: "REAL ESTATE WEBSITE",
    description:
      "Independently designed, developed, and deployed the complete Zarans real-estate website, taking ownership of everything from its visual identity, typography, and colour palette to frontend development and backend integration. Developed the site-visit scheduling and enquiry workflow, improving form submission performance by approximately 80% through optimization. Currently working on scaling and enhancing the platform for real-world usage, serving approximately 100 visitors per week.",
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
      "Avysure is a tourism and travel-safety platform focused on India's Seven Sister States, designed to help travellers explore the North East with greater awareness and confidence.  My contribution was implementing a geofencing-based weather alert feature using the Haversine formula to calculate the distance between a traveller and predefined locations. Integrated with the OpenWeather API, the feature checks weather conditions and triggers alerts when travellers enter a specified radius around locations experiencing adverse weather. The platform also includes SOS assistance and itinerary planning to support safer and more informed travel experiences.",
    technologies: ["Java", "Spring Boot", "MySQL","Geofencing","Haversine Formula","Open Weather API"],
    image: avysureImage,
    liveLink: "https://tour-genie-2q8x.vercel.app/",
    githubLink: "",
  },
  {
    number: "03",
    name: "PreServe",
    category: "HACKATHON PROJECT",
    description:
      "PreServe is a food-waste reduction and inventory management platform inspired by conversations with shopkeepers, from small local stores to larger businesses. Through these interactions, we identified two major challenges: food wastage caused by expired products and the high cost of existing inventory management systems, which often makes them inaccessible to smaller retailers. We built a platform that tracks products nearing expiry and provides actionable suggestions to help shopkeepers reduce wastage and manage inventory more effectively. The project is being developed further with the vision of creating an affordable, practical inventory management solution that small businesses can actually use.",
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

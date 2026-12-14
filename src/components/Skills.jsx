
const skillGroups = [
  {
    number: "01",
    title: "PROGRAMMING LANGUAGES",
    description: "Languages I use to build and solve problems.",
    skills: ["Java", "C", "JavaScript","Python"]
  },
  {
    number: "02",
    title: "DEVELOPMENT",
    description: "Building applications across the stack.",
    skills: ["Spring Boot", "REST APIs", "MySQL", "React", "HTML", "CSS"]
  },
  {
    number: "03",
    title: "PROBLEM SOLVING",
    description: "Concepts and patterns I've practised.",
    skills: [
      "Data Structures",
      "Algorithms",
      "OOP",
      "Binary Search",
      "Trees",
      "Hashing",
      "Two Pointers",
      "Sliding Window"
    ]
  },
  {
    number: "04",
    title: "TOOLS & EXPLORATION",
    description: "Tools I work with and areas I'm exploring.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "MySQL Workbench",
      "Machine Learning"
    ]
  }
];

function Skills() {
  return (
    <section className="skills-section section-dark" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 / MY TOOLKIT</p>
        <h2>
          Learning, building, <span>evolving.</span>
        </h2>
        <p className="section-description">
          The technologies, concepts and tools that shape the way I approach
          problems and build things.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article className="skill-group" key={group.number}>
            <div className="skill-group-top">
              <span className="skill-number">{group.number}</span>
              <span className="skill-group-title">{group.title}</span>
            </div>

            <p className="skill-group-description">
              {group.description}
            </p>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-item" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;

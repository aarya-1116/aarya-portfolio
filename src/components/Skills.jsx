const skillGroups = [
  {
    title: "LANGUAGES",
    skills: ["Java", "C", "JavaScript", "HTML", "CSS"]
  },
  {
    title: "BACKEND & DATABASE",
    skills: ["Spring Boot", "REST APIs", "MySQL"]
  },
  {
    title: "TOOLS",
    skills: ["Git", "GitHub", "VS Code", "MySQL Workbench"]
  },
  {
    title: "CURRENTLY EXPLORING",
    skills: ["React", "Machine Learning", "Backend Development"]
  }
];

function Skills() {
  return (
    <section className="skills-section section-dark" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 / MY TOOLKIT</p>
        <h2>Tools of the <span>trade.</span></h2>
        <p className="section-description">
          Technologies I've worked with and concepts I'm continuing to explore.
        </p>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-group" key={group.title}>
            <p className="skill-group-title">{group.title}</p>

            <div className="skill-list">
              {group.skills.map((skill) => (
                <span className="skill-item" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
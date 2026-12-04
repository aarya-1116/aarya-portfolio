
import { motion } from 'framer-motion';
import { Award, Music, Trophy, BookOpen } from 'lucide-react';

const experiences = [
  {
    year: '2026',
    title: 'Building & Exploring',
    description:
      'Working on practical applications, exploring backend development and strengthening problem-solving skills.',
    icon: BookOpen
  },
  {
    year: '2026',
    title: 'Vivekananda Innovation Hackathon',
    description:
      'Collaborated with a team to develop PreServe and explore solutions to real-world challenges.',
    icon: Trophy
  },
  {
    year: 'ONGOING',
    title: 'Cisco & AI Certifications',
    description:
      'Exploring artificial intelligence, large language models, prompting and full-stack development.',
    icon: Award
  },
  {
    year: 'COLLEGE',
    title: 'College Pipe Band',
    description:
      'Participating in the college pipe band and developing discipline through music and teamwork.',
    icon: Music
  }
];

function Journey() {
  return (
    <section className="section journey-section" id="journey">

      <div className="section-heading">
        <span>04 / MY EXPERIENCES</span>
        <h2>The journey so far<span className="gold">.</span></h2>
      </div>

      <div className="timeline">

        {experiences.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="timeline-item"
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >

              <div className="timeline-icon">
                <Icon size={20} />
              </div>

              <div className="timeline-content">
                <span>{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

            </motion.div>
          );
        })}

      </div>

    </section>
  );
}

export default Journey;

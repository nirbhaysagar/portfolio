import { motion } from 'framer-motion'
import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      id: 1,
      year: '2024',
      title: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      description: 'Leading development of enterprise-level applications, mentoring junior developers, and implementing best practices across the tech stack.',
      achievements: [
        'Led a team of 5 developers',
        'Reduced application load time by 40%',
        'Implemented CI/CD pipeline'
      ]
    },
    {
      id: 2,
      year: '2022',
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      description: 'Developed and maintained multiple web applications using React, Node.js, and cloud technologies. Collaborated with cross-functional teams.',
      achievements: [
        'Built 10+ production applications',
        'Improved code quality by 60%',
        'Mentored 3 junior developers'
      ]
    },
    {
      id: 3,
      year: '2020',
      title: 'Frontend Developer',
      company: 'Creative Agency',
      description: 'Created responsive and interactive user interfaces for various clients. Focused on user experience and modern design principles.',
      achievements: [
        'Delivered 20+ client projects',
        'Achieved 95% client satisfaction',
        'Learned React and Vue.js'
      ]
    },
    {
      id: 4,
      year: '2019',
      title: 'Junior Web Developer',
      company: 'Startup Company',
      description: 'Started career in web development, working on small projects and learning modern web technologies and frameworks.',
      achievements: [
        'Completed 30+ projects',
        'Learned HTML, CSS, JavaScript',
        'Built first full-stack application'
      ]
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="experience-header"
        >
          <h2 className="section-title pixel-text">EXPERIENCE</h2>
          <div className="title-line"></div>
        </motion.div>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-content">
                <div className="timeline-year pixel-text">{exp.year}</div>
                <h3 className="timeline-title pixel-text">{exp.title}</h3>
                <h4 className="timeline-company">{exp.company}</h4>
                <p className="timeline-description">{exp.description}</p>
                <ul className="timeline-achievements">
                  {exp.achievements.map((achievement, achIndex) => (
                    <li key={achIndex}>{achievement}</li>
                  ))}
                </ul>
              </div>
              <div className="timeline-marker">
                <div className="marker-dot"></div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="experience-stats"
        >
          <div className="stat-box">
            <div className="stat-number">5+</div>
            <div className="stat-label pixel-text">YEARS EXPERIENCE</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">50+</div>
            <div className="stat-label pixel-text">PROJECTS COMPLETED</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">20+</div>
            <div className="stat-label pixel-text">HAPPY CLIENTS</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience


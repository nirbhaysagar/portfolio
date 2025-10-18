import { motion } from 'framer-motion'
import { useState } from 'react'
import './Projects.css'

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, real-time inventory management, and admin dashboard.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      image: '🛒',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Full Stack'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates, drag-and-drop functionality, and team collaboration features.',
      tech: ['React', 'TypeScript', 'Socket.io', 'MongoDB'],
      image: '📋',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Full Stack'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'Beautiful weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.',
      tech: ['React', 'D3.js', 'OpenWeather API', 'Chart.js'],
      image: '🌤️',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Frontend'
    },
    {
      id: 4,
      title: 'Social Media Analytics',
      description: 'Advanced analytics platform for social media metrics with data visualization and reporting capabilities.',
      tech: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
      image: '📊',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Full Stack'
    },
    {
      id: 5,
      title: 'Fitness Tracker',
      description: 'Mobile-responsive fitness tracking application with workout plans, progress tracking, and nutrition logging.',
      tech: ['React', 'Node.js', 'MongoDB', 'Express'],
      image: '💪',
      liveUrl: '#',
      githubUrl: '#',
      category: 'Full Stack'
    },
    {
      id: 6,
      title: 'AI Chat Assistant',
      description: 'Intelligent chatbot with natural language processing, context awareness, and multi-language support.',
      tech: ['React', 'Python', 'TensorFlow', 'OpenAI API'],
      image: '🤖',
      liveUrl: '#',
      githubUrl: '#',
      category: 'AI/ML'
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="projects-header"
        >
          <h2 className="section-title pixel-text">PROJECTS</h2>
          <div className="title-line"></div>
          <p className="projects-subtitle">
            A collection of innovative projects showcasing my skills and expertise
          </p>
        </motion.div>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`project-card ${hoveredProject === project.id ? 'hovered' : ''}`}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="project-image">
                <div className="project-icon">{project.image}</div>
                <div className="project-category pixel-text">{project.category}</div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title pixel-text">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag pixel-text">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="project-overlay">
                <div className="project-actions">
                  <a href={project.liveUrl} className="project-btn pixel-text">
                    LIVE DEMO
                  </a>
                  <a href={project.githubUrl} className="project-btn pixel-text">
                    GITHUB
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects


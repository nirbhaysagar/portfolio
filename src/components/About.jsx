import { motion } from 'framer-motion'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="about-header"
        >
          <h2 className="section-title pixel-text">ABOUT</h2>
          <div className="title-line"></div>
        </motion.div>
        
        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="about-text"
          >
            <p className="about-description">
              Passionate full-stack developer with expertise in creating modern, 
              scalable web applications. Specializing in React, Node.js, and cloud 
              technologies, I craft digital solutions that blend cutting-edge 
              functionality with intuitive user experiences.
            </p>
            
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label pixel-text">PROJECTS</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5+</div>
                <div className="stat-label pixel-text">YEARS</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">30+</div>
                <div className="stat-label pixel-text">CLIENTS</div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="about-features"
          >
            <div className="feature-box">
              <div className="feature-icon">⚡</div>
              <h3 className="pixel-text">FAST</h3>
              <p>Optimized performance and lightning-fast load times</p>
            </div>
            
            <div className="feature-box">
              <div className="feature-icon">🔒</div>
              <h3 className="pixel-text">SECURE</h3>
              <p>Enterprise-grade security and best practices</p>
            </div>
            
            <div className="feature-box">
              <div className="feature-icon">📱</div>
              <h3 className="pixel-text">RESPONSIVE</h3>
              <p>Perfect experience across all devices</p>
            </div>
            
            <div className="feature-box">
              <div className="feature-icon">🎨</div>
              <h3 className="pixel-text">MODERN</h3>
              <p>Cutting-edge design and user experience</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About


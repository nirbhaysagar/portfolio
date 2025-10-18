import { motion } from 'framer-motion'
import './Hero.css'

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="scan-line"></div>
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-header"
        >
          <div className="hero-top">
            <span className="pixel-text">LAPD</span>
            <span className="pixel-text">ACCESS *********</span>
          </div>
          
          <h1 className="hero-title">
            <span className="pixel-text">DEVELOPER</span>
            <span className="hero-name glow">YOUR NAME</span>
          </h1>
          
          <div className="hero-classification">
            <span className="pixel-text">CLASSIFICATION:</span>
            <span className="classification-value">FULL STACK DEVELOPER</span>
          </div>
          
          <div className="hero-code">
            <span className="pixel-text">SEC CODE:</span>
            <span>2024-DEV-001</span>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="hero-portrait"
        >
          <div className="portrait-frame">
            <div className="portrait-placeholder">
              <span className="pixel-text">IMAGE</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="hero-authorization"
      >
        <p className="pixel-text authorization-text">
          AUTHORIZATION GRANTED TO THE ABOVE DEVELOPER TO DESIGN, IMPLEMENT, 
          AND DEPLOY ANY SOFTWARE SOLUTION REQUIRED FOR MODERN WEB APPLICATIONS, 
          MOBILE PLATFORMS, AND CUTTING-EDGE TECHNOLOGICAL SYSTEMS.
        </p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="hero-tagline"
      >
        <span className="pixel-text tagline-text">ブレードランナー</span>
        <span className="pixel-text tagline-text">CODE RUNNER</span>
        <span className="pixel-text tagline-text">代码运行器</span>
      </motion.div>
      
      <div className="scroll-indicator">
        <div className="mouse"></div>
        <span className="pixel-text">SCROLL</span>
      </div>
    </section>
  )
}

export default Hero


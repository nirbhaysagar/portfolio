import { useState, useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import './App.css'

function App() {
  const [signalStatus, setSignalStatus] = useState('HIGH')

  useEffect(() => {
    // Simulate signal fluctuation for the Blade Runner aesthetic
    const interval = setInterval(() => {
      setSignalStatus(prev => prev === 'HIGH' ? 'LOW' : 'HIGH')
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="app">
      <Navigation />
      <div className="signal-indicator">
        <span className="signal-text">SIGNAL {signalStatus}</span>
      </div>
      
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
      
      <footer className="footer">
        <p className="pixel-text">PROPERTY OF PORTFOLIO UNIT / DEVELOPER INTERFACE</p>
        <p className="pixel-text">© 2024 | ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  )
}

export default App


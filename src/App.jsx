import { resume } from './data/resume'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <div className="template">
      <header className="site-header">
        <div className="header-inner">
          <a href="#hero" className="header-logo">JPF</a>
          <nav className="nav" aria-label="Main">
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <Hero data={resume} />
      <main className="main">
        <About data={resume} />
        <Experience data={resume} />
        <Education data={resume} />
        <Skills data={resume} />
        <Projects data={resume} />
        <Contact data={resume} />
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <p>&copy; {new Date().getFullYear()} John Paul Frace. Full Stack Developer.</p>
        </div>
      </footer>
    </div>
  )
}

export default App

import './App.css'
import Header from './components/Header'
import Hero from './sections/Hero'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Certifications from './sections/Certifications'
import Publications from './sections/Publications'
import Extracurricular from './sections/Extracurricular'
import Contact from './sections/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <div className="bg-grid"></div>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Publications />
        <Extracurricular />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

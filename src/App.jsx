
import { MotionConfig } from 'motion/react'
import Hero from './sections/Hero'
import About from './sections/About'
import Navbar from './components/Navbar'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main className="min-h-screen bg-slate-950 text-white">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </MotionConfig>
  )
}

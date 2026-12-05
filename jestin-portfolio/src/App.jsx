import { LightboxProvider } from './components/LightboxContext'
import Lightbox from './components/Lightbox'
import LogoSprite from './components/LogoSprite'
import NeuralBackground from './components/NeuralBackground'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import LogoMarquee from './components/LogoMarquee'
import About from './components/About'
import Services from './components/Services'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <LightboxProvider>
      <NeuralBackground />
      <ScrollProgress />
      <LogoSprite />
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Journey />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <Lightbox />
    </LightboxProvider>
  )
}

import Hero from '../components/home/Hero'
import Featured from '../components/home/Featured'
import Benefits from '../components/home/Benefits'
import Testimonials from '../components/home/Testimonials'
import Contact from '../components/home/Contact'

export default function HomePage() {
  return (
    <main>
      <title>Casaevo - Muebles de importación</title>
      <Hero />
      <Featured />
      <Benefits />
      <Testimonials />
      <Contact />
    </main>
  )
}

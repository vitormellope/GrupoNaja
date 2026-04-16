import Navbar from "@/components/marketing/Navbar"
import Hero from "@/components/marketing/Hero"
import Stats from "@/components/marketing/Stats"
import About from "@/components/marketing/About"
import Services from "@/components/marketing/Services"
import Projects from "@/components/marketing/Projects"
import Testimonials from "@/components/marketing/Testimonials"
import Partners from "@/components/marketing/Partners"
import Contact from "@/components/marketing/Contact"
import Footer from "@/components/marketing/Footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Projects />
        <Testimonials />
        <Partners />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

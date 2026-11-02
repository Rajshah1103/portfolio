import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
import { TechStack } from "@/components/sections/tech-stack"
import { Philosophy } from "@/components/sections/philosophy"
import { Now } from "@/components/sections/now"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <TechStack />
      <Philosophy />
      <Now />
      <Contact />
      <Footer />
    </main>
  )
}

import { Hero } from "@/components/sections/hero"
import { Experience } from "@/components/sections/experience"
import { Projects } from "@/components/sections/projects"
// import { Writing } from "@/components/sections/writing"
import { TechStack } from "@/components/sections/tech-stack"
import { Philosophy } from "@/components/sections/philosophy"
import { Now } from "@/components/sections/now"
import { Contact } from "@/components/sections/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Hero />
      <Experience />
      <Projects />
      {/* <Writing /> */}
      <TechStack />
      <Philosophy />
      <Now />
      <Contact />
      <Footer />
    </main>
  )
}

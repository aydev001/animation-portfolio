import HeroSection from "@/components/hero-section"
import ProjectsSection from "@/components/projects-section"
import SkillsSection from "@/components/skills-section"
import ContactSection from "@/components/contact-section"

export const metadata = {
  title: "Alex Dev - Portfolio",
  description: "Animated portfolio with transitions, transforms, and gradients",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
  )
}

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { DifferentialsSection } from "@/components/differentials-section"
import { ExperienceSection } from "@/components/experience-section"
import { CtaSection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen selection:bg-primary/30">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <DifferentialsSection />
      <ExperienceSection />
      <CtaSection />
      <Footer />
    </main>
  )
}

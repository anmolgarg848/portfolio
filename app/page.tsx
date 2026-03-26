import { AboutSection } from "@/components/about-section";
import { AiShowcaseSection } from "@/components/ai-showcase-section";
import { ContactSection } from "@/components/contact-section";
import { EasterEgg } from "@/components/easter-egg";
import { ExperienceSection } from "@/components/experience-section";
import { FocusModeWidget } from "@/components/focus-mode-widget";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { ResumeSection } from "@/components/resume-section";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <EasterEgg />
      <SiteHeader />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <AiShowcaseSection />
      <FocusModeWidget />
      <ResumeSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

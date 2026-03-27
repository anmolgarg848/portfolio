import { AboutSection } from "@/components/about-section";
import { AiExpertiseSection } from "@/components/ai-expertise-section";
import { ContactSection } from "@/components/contact-section";
import { EasterEgg } from "@/components/easter-egg";
import { ExperienceSection } from "@/components/experience-section";
import { FeaturedProjectSection } from "@/components/featured-project-section";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { LiveAiDemoSection } from "@/components/live-ai-demo-section";
import { MetricsStrip } from "@/components/metrics-strip";
import { ProjectsSection } from "@/components/projects-section";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { SkillsSection } from "@/components/skills-section";
import { SystemDesignSection } from "@/components/system-design-section";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <ScrollProgress />
      <EasterEgg />
      <SiteHeader />
      <HeroSection />
      <MetricsStrip />
      <FeaturedProjectSection />
      <SkillsSection />
      <AiExpertiseSection />
      <LiveAiDemoSection />
      <SystemDesignSection />
      <ProjectsSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

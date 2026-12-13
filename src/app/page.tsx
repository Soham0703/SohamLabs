import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { isResumeFileAvailable } from "@/lib/resume";

export default function HomePage() {
  const resumeAvailable = isResumeFileAvailable();

  return (
    <>
      <HeroSection resumeAvailable={resumeAvailable} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <EducationSection />
      <ResumeSection resumeAvailable={resumeAvailable} />
      <ContactSection />
    </>
  );
}

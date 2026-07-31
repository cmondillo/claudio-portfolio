import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CTASection } from "@/components/CTASection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Claudio Mondillo",
  jobTitle: "Senior Integration & AI Engineer",
  url: "https://claudiomondillo.com",
  sameAs: [
    "https://github.com/cmondillo",
    "https://www.linkedin.com/in/claudio-mondillo-4334baa5/",
  ],
  address: { "@type": "PostalAddress", addressLocality: "Zürich", addressCountry: "CH" },
  knowsAbout: [
    "Enterprise Integration",
    "Azure Integration Services",
    "Microsoft BizTalk",
    "AI Agents",
    "Blockchain",
    "Smart Contracts",
    "Solution Architecture",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProcessSection />
      <ProjectsSection />
      <CTASection />
    </>
  );
}

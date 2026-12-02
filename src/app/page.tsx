import { Suspense } from "react";
import { AcademicLabSection } from "@/components/AcademicLabSection";
import { ContactCTA } from "@/components/ContactCTA";
import { DataToolkit } from "@/components/DataToolkit";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FloatingSnippets } from "@/components/FloatingSnippets";
import { Footer } from "@/components/Footer";
import { HeroAbout } from "@/components/HeroAbout";
import { HowIWork } from "@/components/HowIWork";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechMarquee } from "@/components/TechMarquee";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Suspense
        fallback={
          <div className="h-[73px] border-b border-emerald-900/10 bg-[#f6fbf8]/85" />
        }
      >
        <Navbar />
      </Suspense>
      <div className="relative flex-1">
        <FloatingSnippets />
        <main className="relative z-10">
          <HeroAbout />
          <TechMarquee />
          <DataToolkit />
          <HowIWork />
          <ProjectsSection />
          <ExperienceSection />
          <AcademicLabSection />
          <ContactCTA />
        </main>
      </div>
      <Footer />
    </div>
  );
}

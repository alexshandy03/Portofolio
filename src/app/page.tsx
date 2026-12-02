import { AcademicLabSection } from "@/components/AcademicLabSection";
import { ContactCTA } from "@/components/ContactCTA";
import { DataToolkit } from "@/components/DataToolkit";
import { ExperienceSection } from "@/components/ExperienceSection";
import { Footer } from "@/components/Footer";
import { HeroAbout } from "@/components/HeroAbout";
import { HowIWork } from "@/components/HowIWork";
import { Navbar } from "@/components/Navbar";
import { TechMarquee } from "@/components/TechMarquee";

export default function Home() {
  return (
  <div className="flex min-h-screen flex-col">
    <Navbar />
    <main className="flex-1">
      <HeroAbout />
      <TechMarquee />
      <DataToolkit />
      <HowIWork />
      <ExperienceSection />
      <AcademicLabSection />
      <ContactCTA />
    </main>
    <Footer />
  </div>
  );
}

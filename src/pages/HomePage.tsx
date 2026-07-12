import ContactSection from "../components/ContactSection";
import ExperienceSection from "../components/ExperienceSection";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import ProjectsSection from "../components/ProjectsSection";
import StrengthsSection from "../components/StrengthsSection";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-mist">
      <Navbar />
      <HeroSection />
      <ExperienceSection />
      <ProjectsSection />
      <StrengthsSection />
      <ContactSection />
    </main>
  );
}

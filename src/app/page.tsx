"use client";

import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import RecruiterCheatSheet from "@/components/recruiter/RecruiterCheatSheet";
import SkillsSection from "@/components/skills/SkillsSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import DemosSection from "@/components/demos/DemosSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col justify-between overflow-hidden">
      <Navbar />
      <HeroSection />
      <RecruiterCheatSheet />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <DemosSection />
      <ContactSection />
      <Footer />
    </main>
  );
}

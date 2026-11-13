import React from "react";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { HowIBuild } from "@/components/sections/HowIBuild";
import { Skills } from "@/components/sections/Skills";
import { FeaturedProject } from "@/components/sections/FeaturedProject";
import { ProjectAnatomy } from "@/components/sections/ProjectAnatomy";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <HowIBuild />
      <Skills />
      <FeaturedProject />
      <ProjectAnatomy />
      <Experience />
      <Achievements />
      <Education />
      <Contact />
    </div>
  );
}

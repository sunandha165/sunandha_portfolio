import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { FeaturedProjects } from "@/components/portfolio/FeaturedProjects";
import { Skills } from "@/components/portfolio/Skills";
import { Process } from "@/components/portfolio/Process";
import { WhyMe } from "@/components/portfolio/WhyMe";

import { Contact } from "@/components/portfolio/Contact";
import { CursorGlow } from "@/components/portfolio/CursorGlow";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sunandha Mani Vajrapu — Full-Stack Developer" },
      {
        name: "description",
        content:
          "Full-Stack Developer building production-ready web applications and digital experiences for businesses worldwide. Founder of Omnexa Digital Agency.",
      },
      { property: "og:title", content: "Sunandha Mani Vajrapu — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Production-ready React & Node.js applications, SaaS products and client websites — from concept to deployment.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sunandha Mani Vajrapu — Full-Stack Developer" },
      {
        name: "twitter:description",
        content:
          "Production-ready React & Node.js applications, SaaS products and client websites.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <main className="relative overflow-x-hidden">
      <CursorGlow />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <FeaturedProjects />
      <Skills />
      <Process />
      <WhyMe />
      
      <Contact />
    </main>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { SelectedWork } from "@/components/sections/selected-work";
import { Experience } from "@/components/sections/experience";
import { TechStack } from "@/components/sections/tech-stack";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Achievements } from "@/components/sections/achievements";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Full Stack Software Engineer — Portfolio" },
      {
        name: "description",
        content:
          "Independent full-stack software engineer designing and building reliable web and mobile products end-to-end.",
      },
      { property: "og:title", content: "Full Stack Software Engineer — Portfolio" },
      {
        property: "og:description",
        content:
          "Selected work, case studies, and services from a senior full-stack engineer building mobile apps, web platforms, and backend systems.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <main className="min-h-screen bg-[#0a1020]">
      <Navbar />
      <Hero />
      <Services />
      <SelectedWork />
      <Achievements />
      <Experience />
      <TechStack />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}

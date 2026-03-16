import { prisma } from "@/lib/prisma";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

async function getSettings() {
  let settings = await prisma.siteSettings.findFirst();
  if (!settings) {
    settings = await prisma.siteSettings.create({ data: {} });
  }
  return settings;
}

async function getProjects() {
  return await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
}

export default async function Home() {
  const [settings, projects] = await Promise.all([getSettings(), getProjects()]);

  return (
    <>
      <Navbar />
      <Hero
        name={settings.name}
        title={settings.title}
        profileImage={settings.profileImage}
        githubUrl={settings.githubUrl}
        linkedinUrl={settings.linkedinUrl}
        discordUrl={settings.discordUrl}
        resumeUrl={settings.resumeUrl}
      />
      <About about={settings.about} skills={settings.skills} />
      <Projects projects={projects} />
      <Contact />
      <Footer />
    </>
  );
}

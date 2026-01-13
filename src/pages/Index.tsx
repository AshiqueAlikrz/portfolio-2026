import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationSection } from "@/components/EducationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Ashique Ali | Front End & Full Stack Developer</title>
        <meta
          name="description"
          content="Passionate Full Stack Developer with 3.5+ years of experience in React.js, Next.js, Node.js, and MongoDB. Based in Dubai, UAE. Available for opportunities."
        />
        <meta name="keywords" content="Full Stack Developer, React Developer, MERN Stack, Dubai Developer, Web Developer" />
        <meta property="og:title" content="Ashique Ali | Front End & Full Stack Developer" />
        <meta
          property="og:description"
          content="Passionate Full Stack Developer with 3.5+ years of experience building scalable web applications."
        />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://ashiqueali-portfolio.vercel.app/" />
      </Helmet>

      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default Index;

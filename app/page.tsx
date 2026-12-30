import LoadingScreen from "@/components/loading-screen";
import Nav from "@/components/nav";
import Hero from "@/components/hero";
import ProofBanner from "@/components/proof-banner";
import DualIdentity from "@/components/dual-identity";
import Experience from "@/components/experience";
import CaseStudies from "@/components/case-studies";
import Projects from "@/components/projects";
import Decisions from "@/components/decisions";
import SandSimulator from "@/components/sand-simulator";
import Skills from "@/components/skills";
import About from "@/components/about";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import EasterEgg from "@/components/easter-egg";

const Divider = () => <div className="w-full h-px bg-border-subtle max-w-7xl mx-auto" />;

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <LoadingScreen />
      <Nav />

      <main id="main-content" tabIndex={-1} className="flex-1 w-full outline-none">
        <Hero />
        <ProofBanner />
        <DualIdentity />
        <Divider />
        <Experience />
        <CaseStudies />
        <Divider />
        <Projects />
        <Divider />
        <Decisions />
        <Divider />
        <SandSimulator />
        <Divider />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />
      <EasterEgg />
    </div>
  );
}

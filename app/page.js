import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Projects from "@/components/Projects";
import Statement from "@/components/HorizontalStatement";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import RevealObserver from "@/components/RevealObserver";

// Server component: only the interactive pieces (navbar, particles, project
// tilt, statement, smooth scroll, reveal observer) ship JavaScript.
export default function Home() {
  return (
    <>
      <SmoothScroll />
      <RevealObserver />
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <Projects />
        <Statement />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

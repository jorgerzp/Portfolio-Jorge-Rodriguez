import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import RobotSection from "./sections/RobotSection";
import About from "./sections/About";
import Projects from "./sections/Projects";
import CV from "./sections/CV";
import Contact from "./sections/Contact";
import ShaderBackground from "./components/ShaderBackground";
import MemoryBackground from "./components/MemoryBackground";

function Divider() {
  return <div className="section-divider relative z-10" aria-hidden />;
}

export default function App() {
  return (
    <>
      <Navbar />
      <ShaderBackground>
        <Hero />
      </ShaderBackground>

      <MemoryBackground>
        <RobotSection />
        <main className="relative z-10">
          <Divider />
          <About />
          <Divider />
          <Projects />
          <Divider />
          <CV />
          <Divider />
          <Contact />
        </main>
        <Footer />
      </MemoryBackground>
    </>
  );
}

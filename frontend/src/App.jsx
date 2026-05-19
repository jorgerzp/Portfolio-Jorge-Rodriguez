import Background from "./components/Background";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import CV from "./sections/CV";
import Contact from "./sections/Contact";

function Divider() {
  return <div className="section-divider relative z-10" aria-hidden />;
}

export default function App() {
  return (
    <>
      <Background />
      <Navbar />
      <main className="relative z-10">
        <Hero />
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
    </>
  );
}

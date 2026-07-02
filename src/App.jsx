import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

// -----------------------------------------------------------------------
// APP ROOT
// This file only assembles sections in order. To reorder, remove, or add
// a section, edit the JSX below. All copy lives in src/siteData.js.
// -----------------------------------------------------------------------
export default function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

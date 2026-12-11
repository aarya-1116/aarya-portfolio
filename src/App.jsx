import { Analytics } from '@vercel/analytics/react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import DSA from "./components/DSA";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <DSA />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Analytics />
    </>
  );
}

export default App;
import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Education from "./components/Education/Education";
import Experience from "./components/Experience/Experience";
import Award from "./components/Award/Award";
import Portfolio from "./components/Portfolio/Portfolio";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import LoadingScreen from "./components/UI/LoadingScreen";
import CustomCursor from "./components/UI/CustomCursor";

function App() {
  return (
    <div className="relative min-h-screen bg-[#0b0c10] text-[#e0e6ed] selection:bg-[#45f3ff] selection:text-[#0b0c10]">
      <LoadingScreen />
      <CustomCursor />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        {/* <Award /> */}
        <Portfolio />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;

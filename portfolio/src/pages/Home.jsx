import Hero from "../pages/Hero";
import About from "../pages/About";
import Experience from "./Experience";
import Education from "./Education";
import Skills from "../pages/Skills";
import Projects from "../pages/Projects";
import Certifications from "../pages/Certifications";
import Social from "../pages/Social";
import Contact from "../pages/Contact";

const Home = () => {
  return (
    <>

      {/* Hero */}
      <section
        id="hero"
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Hero />
        </div>
      </section>

      {/* About */}
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <About />
        </div>
      </section>

      <Experience />

      {/* Education */}
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Education />
        </div>
      </section>

      {/* Skills */}
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Skills />
        </div>
      </section>

      {/* Projects */}
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Projects />
        </div>
      </section>

      {/* Certifications */}
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Certifications />
        </div>
      </section>

      {/* Social (uncomment if you want) */}
      {/* <section
        id="social"
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Social />
        </div>
      </section> */}

      {/* Contact */}
      <section
        className="min-h-screen flex items-center justify-center px-6 md:px-20"
      >
        <div className="w-full">
          <Contact />
        </div>
      </section>
    </>
  );
};

export default Home;

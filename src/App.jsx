import Navbar   from "./components/Navbar";
import Hero     from "./components/Hero";
import Marquee  from "./components/Marquee";
import About    from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Quote    from "./components/Quote";
import Contact  from "./components/Contact";
import Footer   from "./components/Footer";

export default function App() {
  return (
    <div style={{ backgroundColor: "#0C0C0C" }}>
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Projects />
      <Quote />
      <Contact />
      <Footer />
    </div>
  );
}

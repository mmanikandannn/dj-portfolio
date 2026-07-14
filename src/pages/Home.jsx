import Hero from "../components/Hero";
import About from "../components/About";
import Mixes from "../components/Mixes";
import Genres from "../components/Genres";
import Skills from "../components/Skills";
import Timeline from "../components/Timeline";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import Social from "../components/Social";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Mixes />
      <Genres />
      <Skills />
      <Timeline />
      <Gallery />
      <Testimonials />
      <Social />
      <Contact />
    </main>
  );
}

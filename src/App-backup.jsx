import { useScroll, useTransform } from "framer-motion";
import Contact from "./components/Contact";
import EnvelopeSection from "./components/EnvelopeSection";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import OurStory from "./components/OurStory";
import RSVP from "./components/RSVP";
import WeddingDetails from "./components/WeddingDetails";

function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="relative overflow-x-hidden">
      <Navigation />

      <Hero opacity={opacity} />
      <EnvelopeSection />
      <OurStory />
      <WeddingDetails />
      <Gallery />
      <RSVP />
      <Contact />

      <footer className="bg-black text-white h-96 py-220 text-center">
        <p className="text-sm">© 2025 - Made with love</p>
      </footer>
    </div>
  );
}

export default App;

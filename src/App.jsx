import { useScroll, useTransform } from "framer-motion";
import Contact from "./components/Contact";
import Countdown from "./components/Countdown";
import EnvelopeSection from "./components/EnvelopeSection";
import EucalyptusDecoration from "./components/EucalyptusDecoration";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import RSVP from "./components/RSVP";
import WeddingDetails from "./components/WeddingDetails";

function App() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="relative overflow-x-hidden">
      <EucalyptusDecoration position="top" />
      <Navigation />

      <Hero opacity={opacity} />
      <Countdown />

      <EnvelopeSection />
      <WeddingDetails />
      <Gallery />
      <RSVP />
      <Contact />

      <EucalyptusDecoration position="bottom" />
    </div>
  );
}

export default App;

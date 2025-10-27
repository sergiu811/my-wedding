import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Hero = ({ opacity }) => {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: "transparent",
      }}
    >
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 w-[80%] mx-auto max-h-[60vh] bg-white p-10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.2)] transition-all duration-300 rounded-lg  overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1
            className="text-7xl md:text-9xl font-script text-forest-700 mb-2 tracking-tight"
            style={{ lineHeight: "1.2" }}
          >
            Maria & Sergiu
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="my-12"
        >
          <p
            className="text-xl md:text-2xl font-serif text-forest-600 tracking-wide uppercase"
            style={{ letterSpacing: "0.2em" }}
          >
            We're getting married
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <p className="text-lg md:text-xl text-forest-700 font-light tracking-wide">
            6 September, 2026
          </p>
          <p className="text-base md:text-lg text-forest-500 mt-2 font-light">
            Roma Lake, Medias
          </p>
        </motion.div>

        <motion.div className="mt-20">
          <motion.a
            href="#rsvp"
            className="inline-flex items-centertransition-colors"
          >
            <ChevronDown size={28} strokeWidth={1.5} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;

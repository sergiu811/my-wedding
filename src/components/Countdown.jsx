import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";

import Leave1 from "../../public/bottom_eucalyptus.svg";
import Leave2 from "../../public/top_eucalyptus.svg";

const Countdown = () => {
  const weddingDate = new Date("2026-09-06T16:00:00");

  const calculateTimeLeft = () => {
    const difference = weddingDate - new Date();

    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Zile", value: timeLeft.days },
    { label: "Ore", value: timeLeft.hours },
    { label: "Minute", value: timeLeft.minutes },
    { label: "Secunde", value: timeLeft.seconds },
  ];

  return (
    <section className="relative min-h-[70vh]  overflow-hidden">
      {/* Botanical Leaves Behind Countdown */}
      <motion.img
        src={Leave1}
        alt="Leaf decor"
        className="absolute top-[30%] left-[-40%] w-100 opacity-30 rotate-[-90deg] z-0"
        initial={{ opacity: 0, x: 50, rotate: -90 }}
        whileInView={{ opacity: 0.9, x: -1, rotate: -90 }}
        transition={{ duration: 1.2 }}
      />

      <motion.img
        src={Leave2}
        alt="Leaf decor"
        className="absolute top-[30%] right-[-35%] w-100 opacity-30 rotate-[90deg] z-0"
        initial={{ opacity: 0, x: -50, rotate: -90 }}
        whileInView={{ opacity: 0.9, x: 1, rotate: -90 }}
        transition={{ duration: 1 }}
      />

      {/* Main Content */}
      <div className="max-w-6xl mx-auto w-80 sm:w-96 lg:w-[600px] px-10 py-5 sm:px-8 lg:px-8 relative z-10 bg-white shadow-[0_8px_10px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.2)] transition-all duration-300 rounded-lg  overflow-hidden ">
        <motion.div
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <Calendar
            className="mx-auto text-forest-500 mb-4"
            size={40}
            strokeWidth={1.5}
          />
          <h2 className="text-4xl md:text-5xl font-serif font-light text-forest-800 mb-4 tracking-tight">
            Numărătoarea Inversă
          </h2>
          <p className="text-lg text-forest-600 font-light italic">
            Până când spunem "Da"
          </p>
        </motion.div>

        {/* Countdown Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              viewport={{ once: true }}
              className="bg-white/95 backdrop-blur-sm p-6 md:p-8 text-center shadow-[0_6px_25px_rgb(0,0,0,0.1)] rounded-2xl  transition-all duration-300"
            >
              <div className="text-4xl md:text-6xl font-serif font-light text-black mb-2">
                {String(unit.value).padStart(2, "0")}
              </div>
              <div className="text-sm md:text-base uppercase tracking-[0.15em] text-black font-light">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Corner Ornaments */}
    </section>
  );
};

export default Countdown;

import { motion } from "framer-motion";
import { useState } from "react";
import "./EnvelopeScene.css";

import Leave3 from "../../public/leave3.svg";

export default function EnvelopeScene() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="envelope-scene min-h-[70vh] pt-[10vh] pb-[15vh]">
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1
          className="text-7xl md:text-9xl font-script mb-1 tracking-tight"
          style={{
            lineHeight: "1.2",
            opacity: isOpen ? 0 : 1,
            transition: "opacity 0.8s ease",
          }}
        >
          Apasă pentru a dezvălui!
        </h1>
      </motion.div>
      <div
        id="envelope"
        className={isOpen ? "open" : "close"}
        onClick={handleToggle}
      >
        <motion.img
          src={Leave3}
          alt="Leaf decor"
          className="absolute top-[-80px] left-[-70px] w-36 opacity-90 rotate-[5deg] z-0"
          initial={{ opacity: 0, y: 50, rotate: -25 }}
          whileInView={{ opacity: 0.85, y: 0, rotate: -20 }}
          transition={{ duration: 1.2 }}
        />

        <motion.img
          src={Leave3}
          alt="Leaf decor"
          className="absolute top-[-80px] right-[-80px] w-36 opacity-20 rotate-[30deg] z-0"
          initial={{ opacity: 0, y: 50, rotate: 20 }}
          whileInView={{ opacity: 0.85, y: 0, rotate: 20 }}
          transition={{ duration: 1 }}
        />
        <div className="front flap"></div>
        <div className="front pocket"></div>

        {/* Photos inside envelope */}
        <div className="photos">
          <div className="photo p1">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600"
              alt="Memory 1"
            />
          </div>
          <div className="photo p2">
            <img
              src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600"
              alt="Memory 2"
            />
          </div>
          <div className="photo p3">
            <img
              src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600"
              alt="Memory 3"
            />
          </div>
        </div>

        <div className="letter">
          <div className="words line1 text-3xl font-script text-forest-700 tracking-tight">
            S & M{" "}
          </div>
          <div className="words line2 text-2xl font-script text-forest-700 ">
            Sunteți invitați!
          </div>
          <div className="words line3 text-2xl font-script text-forest-700 ">
            6 Septembrie 2026
          </div>
        </div>
      </div>
    </div>
  );
}

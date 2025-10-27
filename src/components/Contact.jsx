import { motion } from "framer-motion";
import { Phone } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative py-20"
      style={{ background: "transparent" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-light  mb-6 tracking-tight">
            Contactați-ne
          </h2>
          <p className="text-lg text-forest-600 font-light">
            Aveți întrebări? Ne-ar plăcea să auzim de la voi
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            viewport={{ once: true }}
            className="bg-white p-8 text-center shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.2)] transition-all duration-300 rounded-lg relative overflow-hidden"
          >
            <div className="mb-6">
              <Phone className="mx-auto" size={24} strokeWidth={1.5} />
            </div>
            <h3
              className="text-sm font-sans uppercase tracking-widest mb-3"
              style={{ letterSpacing: "0.15em" }}
            >
              Sunați-ne
            </h3>
            <a
              href="tel:+15551234567"
              className=" hover:text-gold-700 transition-colors font-light text-sm"
            >
              (555) 123-4567
            </a>
          </motion.div>
        </div>

        <motion.div
          viewport={{ once: true }}
          className="mt-12 text-center mb-20"
        >
          <p className="font-light text-lg">
            "Abia așteptăm să sărbătorim această zi specială cu voi toți!"
          </p>
          <p className="text-xl font-script  mt-4 tracking-tight">
            - Sergiu & Maria
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

import { motion } from "framer-motion";
import { Calendar, MapPin, Utensils, Church } from "lucide-react";

const WeddingDetails = () => {
  const details = [
    {
      icon: Calendar,
      title: "Data",
      info: "6 Septembrie 2026",
      description: "Duminică",
    },

    {
      icon: MapPin,
      title: "Locație",
      info: "Roma Lake",
      description: "Mediaș",
    },
    {
      icon: Church,
      title: "Cununia Religioasă",
      info: "Catedrala",
      description: "Mediaș",
    },
    {
      icon: Utensils,
      title: "Recepție",
      info: "18:00",
      description: "Cină și dans",
    },
  ];

  return (
    <section
      id="details"
      className="relative py-20"
      style={{ background: "transparent" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-light text-gray-800 mb-6 tracking-tight">
            Detalii Nuntă
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Tot ce trebuie să știți despre ziua noastră specială
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {details.map((detail, index) => {
            const Icon = detail.icon;
            return (
              <motion.div
                key={index}
                viewport={{ once: true }}
                className="bg-white p-8 transition-all duration-300 shadow-lg hover:shadow-xl rounded-lg relative overflow-hidden"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-6">
                    <Icon size={28} strokeWidth={1.5} />
                  </div>
                  <h3
                    className="text-sm font-sans uppercase tracking-widest mb-3"
                    style={{ letterSpacing: "0.15em" }}
                  >
                    {detail.title}
                  </h3>
                  <p className="text-2xl font-serif font-light text-gray-800 mb-2">
                    {detail.info}
                  </p>
                  <p className="text-sm text-gray-600 font-light">
                    {detail.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
        ></motion.div>
      </div>
    </section>
  );
};

export default WeddingDetails;

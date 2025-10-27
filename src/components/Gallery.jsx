import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      id: 1,
      caption: "First Date",
      color: "from-green-200 to-green-300",
      rotation: -3,
    },
    {
      id: 2,
      caption: "Adventure Time",
      color: "from-green-100 to-green-200",
      rotation: 2,
    },
    {
      id: 3,
      caption: "Sunset Moments",
      color: "from-green-300 to-green-400",
      rotation: -2,
    },
    {
      id: 4,
      caption: "Cozy Evenings",
      color: "from-green-50 to-green-100",
      rotation: 4,
    },
    {
      id: 5,
      caption: "The Proposal",
      color: "from-green-200 to-green-300",
      rotation: -1,
    },
    {
      id: 6,
      caption: "Celebrating Love",
      color: "from-green-100 to-green-200",
      rotation: 3,
    },
  ];

  // Duplicate the images multiple times for seamless infinite loop
  const loopImages = [...images, ...images, ...images, ...images];

  return (
    <section id="gallery" className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-4"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-light text-gray-800 mb-6 tracking-tight">
            Our Memories
          </h2>
          <p className="text-lg text-gray-600 font-light">
            Moments we've cherished together
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative w-full overflow-hidden py-4">
          <motion.div
            className="flex gap-8"
            animate={{ x: [0, -1 * (loopImages.length / 4) * 348] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 40,
              ease: "linear",
            }}
          >
            {loopImages.map((image, index) => (
              <motion.div
                key={`${image.id}-${index}`}
                className="min-w-[300px] sm:min-w-[340px] cursor-pointer"
                style={{ rotate: `${image.rotation}deg` }}
                whileHover={{ scale: 1.05, rotate: 0 }}
                onClick={() => setSelectedImage(image)}
              >
                <div className="bg-white p-4 pb-16 rounded-md hover:shadow-xl transition-shadow duration-300">
                  <div
                    className={`bg-gradient-to-br ${image.color} aspect-square rounded flex items-center justify-center`}
                  >
                    <div className="text-center p-8">
                      <div className="text-6xl mb-4">📷</div>
                      <p className="text-gray-700 font-serif text-lg">
                        {image.caption}
                      </p>
                    </div>
                  </div>
                  <p className="text-center mt-4 font-serif text-gray-600 italic">
                    {image.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.button
                className="absolute top-4 right-4 text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={32} />
              </motion.button>

              <motion.div
                className="bg-white p-6 pb-20 max-w-2xl w-full "
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className={`bg-gradient-to-br ${selectedImage.color} aspect-square rounded flex items-center justify-center`}
                >
                  <div className="text-center p-12">
                    <div className="text-9xl mb-6">📷</div>
                    <p className="text-gray-700 font-serif text-2xl">
                      {selectedImage.caption}
                    </p>
                  </div>
                </div>
                <p className="text-center mt-6 font-serif text-gray-600 italic text-xl">
                  {selectedImage.caption}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;

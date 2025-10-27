import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, Mail, Send, User } from "lucide-react";
import { useState } from "react";

const RSVP = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    attending: "",
    accommodation: "",
    plusOne: false,
    partnerName: "",
    menuType: "",
    partnerMenuType: "",
    dietaryRestrictions: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Numele este obligatoriu";
    if (!formData.email.trim()) {
      newErrors.email = "Email-ul este obligatoriu";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email-ul este invalid";
    }
    if (!formData.attending)
      newErrors.attending = "Vă rugăm să ne spuneți dacă veți participa";
    if (formData.attending === "yes") {
      if (!formData.accommodation)
        newErrors.accommodation = "Vă rugăm să ne spuneți despre cazare";
      if (!formData.menuType) newErrors.menuType = "Vă rugăm să selectați un tip de meniu";
      if (formData.plusOne && !formData.partnerName.trim()) {
        newErrors.partnerName = "Numele partenerului/ei este obligatoriu";
      }
      if (formData.plusOne && !formData.partnerMenuType) {
        newErrors.partnerMenuType = "Vă rugăm să selectați meniul partenerului/ei";
      }
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted:", formData);
      setIsSubmitted(true);

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          attending: "",
          accommodation: "",
          plusOne: false,
          partnerName: "",
          menuType: "",
          partnerMenuType: "",
          dietaryRestrictions: "",
          message: "",
        });
      }, 5000);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <section
      id="rsvp"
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
          <h2 className="text-5xl md:text-6xl font-serif font-light text-forest-800 mb-6 tracking-tight">
            Confirmă Prezența
          </h2>
          <p className="text-lg text-forest-600 font-light">
            Vă rugăm să ne confirmați prezența
          </p>
          <p className="text-forest-500 mt-3 font-light text-sm">
            Vă rugăm să răspundeți până pe 6 August 2026
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20, rotate: -1 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-lg border relative overflow-hidden"
              style={{
                backgroundImage:
                  "linear-gradient(to bottom, rgba(250,248,245,0.95), rgba(255,255,255,0.98))",
              }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="flex items-center text-forest-700 font-light mb-3">
                    <User
                      size={18}
                      className="mr-2 text-forest-500"
                      strokeWidth={1.5}
                    />
                    Nume Complet *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded focus:outline-none transition-colors font-light ${
                      errors.name ? "border-red-400" : "border-beige-300"
                    }`}
                    placeholder="Ion Popescu"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center text-forest-700 font-light mb-3">
                    <Mail
                      size={18}
                      className="mr-2 text-forest-500"
                      strokeWidth={1.5}
                    />
                    Adresă Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded focus:outline-none transition-colors font-light ${
                      errors.email ? "border-red-400" : "border-beige-300"
                    }`}
                    placeholder="ion@exemplu.ro"
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Attending */}
                <div>
                  <label className="block text-forest-700 font-light mb-4">
                    Veți participa? *
                  </label>
                  <div className="flex gap-4">
                    <label className="flex-1">
                      <input
                        type="radio"
                        name="attending"
                        value="yes"
                        checked={formData.attending === "yes"}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div
                        className={`p-4 border text-center cursor-pointer transition-all font-light ${
                          formData.attending === "yes"
                            ? "border-forest-500 bg-forest-50"
                            : "border-beige-300 hover:border-gold-400"
                        }`}
                      >
                        <p>Accept cu Bucurie</p>
                      </div>
                    </label>
                    <label className="flex-1">
                      <input
                        type="radio"
                        name="attending"
                        value="no"
                        checked={formData.attending === "no"}
                        onChange={handleChange}
                        className="sr-only"
                      />
                      <div
                        className={`p-4 border text-center cursor-pointer transition-all font-light ${
                          formData.attending === "no"
                            ? "border-forest-500 bg-forest-50"
                            : "border-beige-300 hover:border-gold-400"
                        }`}
                      >
                        <p>Regret, Nu Pot Participa</p>
                      </div>
                    </label>
                  </div>
                  {errors.attending && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.attending}
                    </p>
                  )}
                </div>

                {/* Plus One Toggle */}
                {formData.attending === "yes" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="plusOne"
                        checked={formData.plusOne}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            plusOne: e.target.checked,
                            partnerName: "",
                            partnerMenuType: "",
                          }))
                        }
                        className="w-5 h-5 text-forest-600 focus:ring-forest-500 border-classic-300"
                      />
                      <span className="ml-3 text-forest-700 font-light">
                        Vin însoțit/ă
                      </span>
                    </label>
                  </motion.div>
                )}

                {/* Partner Name */}
                {formData.attending === "yes" && formData.plusOne && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="flex items-center text-forest-700 font-light mb-3">
                      <User
                        size={18}
                        className="mr-2 text-forest-500"
                        strokeWidth={1.5}
                      />
                      Numele Complet al Partenerului/ei *
                    </label>
                    <input
                      type="text"
                      name="partnerName"
                      value={formData.partnerName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border focus:outline-none transition-colors font-light ${
                        errors.partnerName
                          ? "border-red-400"
                          : "border-classic-300"
                      }`}
                      placeholder="Numele partenerului/ei"
                    />
                    {errors.partnerName && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.partnerName}
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Accommodation */}
                {formData.attending === "yes" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="block text-forest-700 font-light mb-4">
                      Aveți nevoie de cazare? *
                    </label>
                    <div className="flex gap-4">
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="accommodation"
                          value="yes"
                          checked={formData.accommodation === "yes"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border text-center cursor-pointer transition-all font-light ${
                            formData.accommodation === "yes"
                              ? "border-forest-500 bg-forest-50"
                              : "border-beige-300 hover:border-gold-400"
                          }`}
                        >
                          <p>Da, Vă Rog</p>
                        </div>
                      </label>
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="accommodation"
                          value="no"
                          checked={formData.accommodation === "no"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border text-center cursor-pointer transition-all font-light ${
                            formData.accommodation === "no"
                              ? "border-forest-500 bg-forest-50"
                              : "border-beige-300 hover:border-gold-400"
                          }`}
                        >
                          <p>Nu, Mulțumesc</p>
                        </div>
                      </label>
                    </div>
                    {errors.accommodation && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.accommodation}
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Menu Type */}
                {formData.attending === "yes" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="block text-forest-700 font-light mb-4">
                      Preferința Dumneavoastră de Meniu *
                    </label>
                    <div className="flex gap-4">
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="menuType"
                          value="classic"
                          checked={formData.menuType === "classic"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border text-center cursor-pointer transition-all font-light ${
                            formData.menuType === "classic"
                              ? "border-forest-500 bg-forest-50"
                              : "border-beige-300 hover:border-gold-400"
                          }`}
                        >
                          <p>Meniu Clasic</p>
                        </div>
                      </label>
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="menuType"
                          value="vegan"
                          checked={formData.menuType === "vegan"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border text-center cursor-pointer transition-all font-light ${
                            formData.menuType === "vegan"
                              ? "border-forest-500 bg-forest-50"
                              : "border-beige-300 hover:border-gold-400"
                          }`}
                        >
                          <p>Meniu Vegan</p>
                        </div>
                      </label>
                    </div>
                    {errors.menuType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.menuType}
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Partner Menu Type */}
                {formData.attending === "yes" && formData.plusOne && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="block text-forest-700 font-light mb-4">
                      Preferința de Meniu a Partenerului/ei *
                    </label>
                    <div className="flex gap-4">
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="partnerMenuType"
                          value="classic"
                          checked={formData.partnerMenuType === "classic"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border text-center cursor-pointer transition-all font-light ${
                            formData.partnerMenuType === "classic"
                              ? "border-forest-500 bg-forest-50"
                              : "border-beige-300 hover:border-gold-400"
                          }`}
                        >
                          <p>Meniu Clasic</p>
                        </div>
                      </label>
                      <label className="flex-1">
                        <input
                          type="radio"
                          name="partnerMenuType"
                          value="vegan"
                          checked={formData.partnerMenuType === "vegan"}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div
                          className={`p-4 border text-center cursor-pointer transition-all font-light ${
                            formData.partnerMenuType === "vegan"
                              ? "border-forest-500 bg-forest-50"
                              : "border-beige-300 hover:border-gold-400"
                          }`}
                        >
                          <p>Meniu Vegan</p>
                        </div>
                      </label>
                    </div>
                    {errors.partnerMenuType && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.partnerMenuType}
                      </p>
                    )}
                  </motion.div>
                )}

                {/* Dietary Restrictions */}
                {formData.attending === "yes" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="block text-forest-700 font-light mb-3">
                      Restricții Alimentare sau Alergii
                    </label>
                    <input
                      type="text"
                      name="dietaryRestrictions"
                      value={formData.dietaryRestrictions}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border rounded border-beige-300 focus:outline-none transition-colors font-light"
                      placeholder="Vă rugăm să ne anunțați dacă aveți restricții alimentare"
                    />
                  </motion.div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-forest-700 font-light mb-3">
                    Mesaj pentru Miri
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border rounded border-beige-300 focus:outline-none transition-colors resize-none font-light"
                    placeholder="Împărtășiți-ne gândurile și urările dumneavoastră..."
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-forest-600 text-white py-4 rounded-lg font-light text-lg hover:bg-forest-700 transition-colors flex items-center justify-center shadow-md hover:shadow-lg"
                >
                  <Send size={20} className="mr-2" />
                  Trimite Confirmarea
                </motion.button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-white p-12 text-center rounded-lg border shadow-lg"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle
                  className="mx-auto text-forest-500 mb-6"
                  size={64}
                  strokeWidth={1.5}
                />
              </motion.div>
              <h3 className="text-3xl font-serif font-light text-forest-800 mb-6 tracking-tight">
                Mulțumim!
              </h3>
              <p className="text-lg text-forest-600 mb-3 font-light">
                Confirmarea dumneavoastră a fost primită.
              </p>
              <p className="text-forest-500 font-light">
                Suntem încântați să sărbătorim împreună cu voi!
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default RSVP;

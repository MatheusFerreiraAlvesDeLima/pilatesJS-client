import React from 'react';
import { motion } from 'framer-motion';
import { contactInfo } from '../data/contactInfo';
import bannerPrincipal from '../assets/Banner_princ.webp';
import bannerPrincipalMobile from '../assets/resized/Banner_princ.webp';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FiMessageCircle, FiMapPin, FiCheckCircle } from 'react-icons/fi';

export const HeroSection = () => {
  const fullAddress = `${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.city}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  const fadeUp = { hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } };
  const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.8 } } };
  const staggerItem = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

  return (
    <>
      <section className="fixed inset-0 w-full h-screen z-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <picture>
            <source media="(max-width: 768px)" srcSet={bannerPrincipalMobile} width="400" height="800" />
            <img
              src={bannerPrincipal}
              alt="Estúdio de Pilates Evelyn"
              className="w-full h-full object-cover"
              style={{ transform: 'scale(1.02)' }}
              fetchpriority="high"
              loading="eager"
              decoding="sync"
              width="1920"
              height="1080"
            />
          </picture>
        </motion.div>

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative h-full flex items-center z-10 pt-14 lg:pt-16">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto lg:mx-0 text-center lg:text-left">

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-block mb-4"
              >
                <span className="px-4 py-2 bg-amber-400/20 backdrop-blur-sm border border-amber-400/30 rounded-full text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
                  ⚡ E C PILATES & FISIOTERAPIA
                </span>
              </motion.div>

              <motion.h1
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 leading-tight drop-shadow-lg"
              >
                Movimento, cuidado e{' '}
                <span className="relative inline-block">
                  <span className="absolute -inset-2 bg-gradient-to-r from-amber-400/30 via-yellow-400/30 to-amber-400/30 blur-2xl rounded-full" />
                  <span className="relative bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-200 bg-clip-text text-transparent">
                    resultado
                  </span>
                </span>{' '}em cada fase da sua vida.
              </motion.h1>

              <motion.p
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-base sm:text-lg text-gray-50/95 mb-4 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
              >
                Pilates e fisioterapia integrados, com atendimento individualizado, 
                estrutura completa e acompanhamento profissional para você se movimentar 
                com segurança, consciência corporal e qualidade de vida.
              </motion.p>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-3 mb-4 justify-center lg:justify-start"
              >
                <motion.div variants={staggerItem} className="flex items-center gap-1.5">
                  <FiCheckCircle className="w-4 h-4 text-amber-400" />
                  <span className="text-xs sm:text-sm text-gray-200/90">Atendimento individualizado</span>
                </motion.div>
                <motion.div variants={staggerItem} className="flex items-center gap-1.5">
                  <FiCheckCircle className="w-4 h-4 text-amber-400" />
                  <span className="text-xs sm:text-sm text-gray-200/90">Estrutura completa</span>
                </motion.div>
                <motion.div variants={staggerItem} className="flex items-center gap-1.5">
                  <FiCheckCircle className="w-4 h-4 text-amber-400" />
                  <span className="text-xs sm:text-sm text-gray-200/90">Profissionais especializados</span>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mb-5 flex justify-center lg:justify-start"
              >
                <div className="flex items-center gap-3">
                  <div className="w-1 h-7 bg-gradient-to-b from-amber-400 to-amber-500 rounded-full" />
                  <span className="text-amber-300 font-medium tracking-wide text-base sm:text-lg italic drop-shadow">
                    Respire. Conecte-se. Transforme.
                  </span>
                </div>
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                transition={{ duration: 0.6, delay: 0.9 }}
                className="flex flex-col sm:flex-row gap-3 mb-5 justify-center lg:justify-start"
              >
                <a
                  href={contactInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 bg-[#E6B84D] hover:bg-[#F0C45A] text-[#1A1A1A] font-bold text-sm sm:text-base px-7 py-3.5 rounded-md transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <FiMessageCircle className="w-4 h-4" />
                  Agende sua aula experimental
                </a>

                <a
                  href={mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center gap-2 bg-white/5 backdrop-blur-sm border border-white/20 text-white/90 font-medium text-sm sm:text-base px-7 py-3.5 rounded-md hover:bg-white/10 transition-all duration-300"
                >
                  <FiMapPin className="w-4 h-4" />
                  Conheça o studio
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="flex flex-col items-start gap-2"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs sm:text-sm text-gray-300 font-medium uppercase tracking-wider">
                    Siga nossas redes
                  </span>
                  <div className="w-12 h-px bg-gradient-to-r from-amber-400/50 to-transparent" />
                </div>

                <div className="flex gap-3">
                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href={contactInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 rounded-xl hover:shadow-xl hover:shadow-purple-600/30 transition-all"
                    aria-label="Instagram"
                  >
                    <FaInstagram size={18} className="text-white" />
                  </motion.a>

                  <motion.a
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    href={contactInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl hover:shadow-xl hover:shadow-blue-600/30 transition-all"
                    aria-label="Facebook"
                  >
                    <FaFacebook size={18} className="text-white" />
                  </motion.a>
                </div>
              </motion.div>

            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2.3, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-white/60 text-xs uppercase tracking-wider hidden sm:block">Scroll</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5 backdrop-blur-sm">
              <motion.div 
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-1.5 h-1.5 bg-white rounded-full"
              />
            </div>
          </motion.div>
        </motion.div>
      </section>

      <div className="h-screen w-full" />
    </>
  );
};

export default HeroSection;
import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { contactInfo } from '../data/contactInfo';
import bannerPrincipal from '../assets/Banner_princ.webp';
import bannerPrincipalMobile from '../assets/resized/Banner_princ.webp';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { FiCheckCircle } from 'react-icons/fi';

export const HeroSectionMobile = () => {
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef(null);

  const fullAddress = `${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.city}`;
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;

  useEffect(() => {
    if (!contentRef.current) return;

    const updateHeight = (entries) => {
      requestAnimationFrame(() => {
        if (entries[0]?.target) {
          setContentHeight(entries[0].target.clientHeight);
        }
      });
    };

    const observer = new ResizeObserver(updateHeight);
    observer.observe(contentRef.current);
    setContentHeight(contentRef.current.clientHeight);

    return () => observer.disconnect();
  }, []);

  const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <>
      <section className="fixed inset-0 w-full h-screen z-0 overflow-hidden lg:hidden">
        <picture>
          <source media="(max-width: 640px)" srcSet={bannerPrincipalMobile} width="400" height="800" />
          <img
            src={bannerPrincipal}
            alt="Estúdio de Pilates Evelyn"
            className="absolute inset-0 w-full h-full object-cover"
            width="400"
            height="800"
            fetchpriority="high"
            loading="eager"
            decoding="sync"
          />
        </picture>
        
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col justify-end pb-12">
          <div ref={contentRef} className="px-6 pb-8">
            <div className="space-y-4">
              <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }}>
                <h1 className="text-3xl font-bold text-white leading-tight">
                  Equilíbrio, Força e <span className="text-amber-400">Bem-estar</span>
                </h1>
              </motion.div>

              <div className="space-y-2">
                {['Atendimento individualizado', 'Estrutura completa', 'Profissionais especializados'].map((text, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <FiCheckCircle className="w-4 h-4 text-amber-400" />
                    <span className="text-sm text-gray-200">{text}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <a href={contactInfo.whatsapp} className="block w-full bg-[#E6B84D] text-black font-bold py-3 rounded text-center">
                  Agendar
                </a>
                <a href={mapsLink} className="block w-full border border-white/20 text-white py-3 rounded text-center">
                  Localização
                </a>
              </div>

              <div className="flex gap-3 pt-2">
                <a href={contactInfo.instagram} aria-label="Instagram">
                  <FaInstagram size={18} className="text-white" />
                </a>
                <a href={contactInfo.facebook} aria-label="Facebook">
                  <FaFacebook size={18} className="text-white" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: contentHeight > 0 ? `calc(100vh - ${contentHeight}px + 2rem)` : '100vh' }} className="lg:hidden" />
    </>
  );
};

export default HeroSectionMobile;
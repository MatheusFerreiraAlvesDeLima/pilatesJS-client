import React from "react";
import { motion } from "framer-motion";
import { FiActivity, FiHeart, FiBone, FiZap, FiSparkles } from 'react-icons/fi';
import fotoFisio from "../assets/fisio/Fisio.webp";
import fotoFisioMobile from "../assets/resized/fisio.webp";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export const FisioterapiaSection = () => {
  const tratamentos = [
    { nome: "Reabilitação Funcional", descricao: "Recuperação de movimentos e funções do corpo.", icon: FiActivity },
    { nome: "Alívio de Dores", descricao: "Tratamentos para dores musculares e articulares.", icon: FiHeart },
    { nome: "Correção Postural", descricao: "Ajustes para melhorar postura e evitar lesões.", icon: FiBone },
    { nome: "Mobilidade", descricao: "Aumento da flexibilidade e amplitude de movimento.", icon: FiZap },
    { nome: "Bem-estar", descricao: "Qualidade de vida com acompanhamento profissional.", icon: FiSparkles }
  ];

  return (
    <section className="relative w-full py-12 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[15%] -right-[10%] w-[30%] h-[30%] bg-[#1F6B52]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-[10%] -left-[10%] w-[35%] h-[35%] bg-[#C6A75E]/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-2 border border-[#1F6B52]/20">
            <FiSparkles className="w-3 h-3 text-[#C6A75E]" />
            <span className="text-[10px] font-semibold text-[#1F6B52] uppercase tracking-wider">
              Fisioterapia
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1C1C1C]">
            Movimento com qualidade e saúde
          </h2>
          <p className="text-xs text-[#4A4A4A] max-w-xl mx-auto mt-1">
            Tratamentos personalizados para recuperação, prevenção e bem-estar.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row"
        >
          <motion.div variants={fadeIn} className="flex-1 p-5 lg:p-8 order-2 lg:order-1">
            <div className="space-y-4">
              <p className="text-xs text-[#4A4A4A] leading-relaxed">
                A fisioterapia atua na prevenção, tratamento e reabilitação de lesões, promovendo qualidade de vida e bem-estar.
              </p>
              <p className="text-xs text-[#4A4A4A] leading-relaxed">
                Com acompanhamento profissional, é possível recuperar movimentos, reduzir dores e fortalecer o corpo de forma segura e eficiente.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {tratamentos.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-2 bg-[#F8F7F4] p-3 rounded-lg border border-[#1F6B52]/10 hover:shadow-sm transition">
                      <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F4F1E8] text-[#C6A75E]">
                        <Icon size={14} />
                      </div>
                      <div>
                        <h3 className="text-[11px] font-semibold text-[#1C1C1C]">{item.nome}</h3>
                        <p className="text-[10px] text-[#4A4A4A]">{item.descricao}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="lg:w-[40%] relative min-h-[320px] lg:min-h-[420px] order-1 lg:order-2">
            <picture>
              <source media="(max-width: 1023px)" srcSet={fotoFisioMobile} />
              <img
                src={fotoFisio}
                alt="Atendimento de fisioterapia"
                className="absolute inset-0 w-full h-full object-cover"
                width="640"
                height="480"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default React.memo(FisioterapiaSection);
import React from 'react';
import { FiUserCheck, FiAward, FiHome, FiActivity, FiSparkles, FiHeart, FiCheckCircle } from 'react-icons/fi';
import { contactInfo } from '../data/contactInfo';
import heroImage from '../assets/Captura de tela 2026-02-12 021954 (1).webp';
import heroImageMobile from '../assets/resized/Captura de tela 2026-02-12 021954 (1).webp';

const FeatureCard = ({ number, title, description, icon: Icon }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-[#C6A75E]/15 flex flex-col h-full group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
      <div className="flex justify-between items-start mb-2">
        <span className="text-sm font-bold text-[#C6A75E]/40">{number}</span>
        <div className="p-1.5 rounded-lg bg-[#F4F1E8] group-hover:bg-[#C6A75E] transition-colors">
          <Icon className="w-3.5 h-3.5 text-[#C6A75E] group-hover:text-white" />
        </div>
      </div>
      <h3 className="text-xs font-bold text-[#1C1C1C] mb-1 group-hover:text-[#1F6B52] transition-colors">{title}</h3>
      <p className="text-[10px] text-[#4A4A4A] leading-relaxed">{description}</p>
    </div>
  );
};

export const BenefitsSection = () => {
  const features = [
    { number: "01", title: "Atendimento individualizado", description: "Mesmo em aulas compartilhadas, o olhar é atento e personalizado. Cada exercício é adaptado às suas necessidades.", icon: FiUserCheck },
    { number: "02", title: "Profissionais qualificados", description: "Equipe capacitada e em constante atualização, que acompanha sua evolução de forma cuidadosa e responsável.", icon: FiAward },
    { number: "03", title: "Estrutura completa", description: "Espaço amplo, organizado e equipado com aparelhos completos, pensado para seu conforto e bem-estar.", icon: FiHome },
    { number: "04", title: "Movimento consciente", description: "Pilates com controle, respiração e consciência corporal, sempre com foco em qualidade de vida.", icon: FiActivity },
    { number: "05", title: "Resultados reais", description: "Mais disposição, menos dor, melhora da postura, força e equilíbrio para viver melhor.", icon: FiSparkles }
  ];

  return (
    <section id="beneficios" className="w-full py-8 sm:py-10 bg-[#F8FBF9]">
      <div className="flex flex-col lg:flex-row max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 gap-6">
        <div className="relative lg:w-[40%] w-full min-h-[280px] lg:min-h-[350px] rounded-xl overflow-hidden shadow-md bg-[#EAF4EF]">
          <picture>
            <source media="(max-width: 768px)" srcSet={heroImageMobile} width="640" height="480" />
            <img src={heroImage} alt="Estúdio de Pilates" className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" width="640" height="480" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1F6B52]/30 to-transparent"></div>
          <div className="absolute bottom-4 left-4 right-4 lg:right-auto lg:w-52 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-md border-l-4 border-[#C6A75E]">
            <p className="text-[10px] font-medium italic text-[#1C1C1C]">"Transforme sua relação com o movimento."</p>
          </div>
        </div>

        <div className="lg:w-[60%] w-full">
          <div className="max-w-4xl mx-auto">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-[2px] bg-[#C6A75E]"></div>
                <span className="text-[10px] font-bold tracking-widest uppercase text-[#C6A75E]">Diferenciais</span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-2">Por que escolher a <span className="text-[#1F6B52]">E C Pilates?</span></h2>
              <p className="text-xs text-[#4A4A4A] leading-relaxed max-w-2xl">Na E C Pilates & Fisioterapia, o cuidado é único. Oferecemos um acompanhamento próximo, consciente e especializado.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
              {features.map((feature, index) => (<FeatureCard key={index} {...feature} />))}
              <div className="p-4 rounded-xl shadow-sm flex flex-col h-full group hover:shadow-md transition-all duration-300 hover:-translate-y-0.5" style={{ background: 'linear-gradient(135deg, #2E7D63, #1F6B52)' }}>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm font-bold text-white/40">06</span>
                  <div className="p-1.5 rounded-lg bg-white/20"><FiHeart size={14} className="text-white" /></div>
                </div>
                <h3 className="text-xs font-bold mb-1 text-white">Nosso Propósito</h3>
                <p className="text-[10px] text-white/90 leading-relaxed">Ajudar você a se reconectar com o seu corpo.<span className="font-bold block mt-1">Respire. Conecte-se. Transforme.</span></p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-3 border-t border-[#EAF4EF]">
              <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-[#C6A75E] hover:bg-[#B8963F] text-white px-5 py-2.5 rounded-lg font-bold flex items-center justify-center gap-2 text-xs transition-all shadow-md">Agende sua aula experimental</a>
              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#4A4A4A]"><FiCheckCircle size={12} className="text-[#C6A75E]" /><span>Atendimento Personalizado</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
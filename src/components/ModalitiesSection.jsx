import React from 'react';
import { Card } from './ui/Card';  // ✅ CORRIGIDO: ./ui/Card
import { contactInfo } from '../data/contactInfo';
import { FiSparkles } from 'react-icons/fi';
import fisioterapiaImage from '../assets/fisio/Fisio.webp';
import fisioterapiaMobile from '../assets/resized/fisio.webp';
import pilatesImage from "../assets/estudio.webp";
import pilatesMobile from "../assets/resized/estudio.webp";
import massagemImage from '../assets/quarta.webp';
import massagemMobile from '../assets/resized/quarta.webp';

export const ModalitiesSection = () => {
  const getWhatsAppMessage = (service) => {
    const messages = {
      fisioterapia: `Olá! Gostaria de agendar uma avaliação de *Fisioterapia* no ${contactInfo.studioName}.`,
      pilates: `Olá! Gostaria de começar *Pilates* no ${contactInfo.studioName}.`,
      massagem: `Olá! Gostaria de agendar uma *Massagem* no ${contactInfo.studioName}.`
    };
    return encodeURIComponent(messages[service] || `Olá! Gostaria de mais informações.`);
  };

  const modalities = [
    {
      id: 1, title: "Fisioterapia", subtitle: "Especializada em Reabilitação",
      gradient: "from-[#C6A75E] to-[#B8963F]", badge: "Orçamento Grátis",
      image: fisioterapiaImage, imageMobile: fisioterapiaMobile, serviceType: "fisioterapia",
      description: "Tratamento especializado para recuperação de lesões e dores crônicas.",
      features: ["Avaliação individualizada", "Exercícios terapêuticos", "Tratamento da dor", "Reabilitação pós-operatória"]
    },
    {
      id: 2, title: "Pilates", subtitle: "Método Completo",
      gradient: "from-[#1F6B52] to-[#2E7D63]", badge: "Mais Popular",
      image: pilatesImage, imageMobile: pilatesMobile, serviceType: "pilates",
      description: "Método completo que trabalha corpo e mente, promovendo equilíbrio e força.",
      features: ["Aulas individuais ou em grupo", "Equipamentos modernos", "Pilates terapêutico", "Pilates para gestantes"]
    },
    {
      id: 3, title: "Massagem", subtitle: "Terapêutica & Relaxante",
      gradient: "from-[#C6A75E] to-[#B8963F]", badge: "Alívio Imediato",
      image: massagemImage, imageMobile: massagemMobile, serviceType: "massagem",
      description: "Massagens terapêuticas para alívio do estresse e relaxamento muscular.",
      features: ["Massagem relaxante", "Massagem desportiva", "Drenagem linfática", "Massagem terapêutica"]
    }
  ];

  return (
    <section id="modalidades" className="py-8 sm:py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-2 border border-[#1F6B52]/20">
            <FiSparkles className="w-3 h-3 text-[#C6A75E]" />
            <span className="text-[10px] font-semibold text-[#1F6B52] uppercase tracking-wider">Serviços</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-1">Nossos Serviços Especializados</h2>
          <p className="text-xs text-[#4A4A4A] max-w-xl mx-auto">Tratamentos personalizados para cuidar do seu corpo com segurança e resultado.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {modalities.map((modality) => (
            <Card key={modality.id} hoverEffect className="rounded-xl overflow-hidden flex flex-col border border-[#1F6B52]/10 hover:shadow-lg">
              <div className="relative h-44 overflow-hidden">
                <picture>
                  <source media="(max-width: 768px)" srcSet={modality.imageMobile} width="400" height="300" />
                  <img src={modality.image} alt={modality.title} className="w-full h-full object-cover" loading="lazy" decoding="async" width="400" height="300" />
                </picture>
                <div className={`absolute inset-0 bg-gradient-to-t ${modality.gradient}/70 via-black/20 to-transparent`} />
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 backdrop-blur-sm text-[#1C1C1C] px-2 py-1 rounded-full text-[10px] font-semibold shadow">{modality.badge}</span>
                </div>
                <div className="absolute bottom-3 left-3">
                  <h3 className="text-base font-bold text-white">{modality.title}</h3>
                  <p className="text-[10px] text-white/90">{modality.subtitle}</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#4A4A4A] mb-3">{modality.description}</p>
                <div className="space-y-1.5 mb-4">
                  {modality.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-1.5">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${modality.gradient}`} />
                      <span className="text-[10px] text-[#4A4A4A]">{feature}</span>
                    </div>
                  ))}
                </div>
                <a href={`${contactInfo.whatsapp}?text=${getWhatsAppMessage(modality.serviceType)}`} target="_blank" rel="noopener noreferrer"
                   className={`block text-center bg-gradient-to-r ${modality.gradient} text-white px-3 py-2 rounded-full text-xs font-medium hover:shadow-md transition-all`}>
                  {modality.id === 1 ? "Marcar Avaliação" : modality.id === 2 ? "Começar Pilates" : "Agendar Massagem"}
                </a>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 bg-gradient-to-r from-[#EAF4EF] to-[#F4F1E8] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 border border-[#C6A75E]/20">
          <div>
            <h3 className="text-sm font-semibold text-[#1C1C1C]">Não sabe qual serviço escolher?</h3>
            <p className="text-xs text-[#4A4A4A]">Nossa equipe pode indicar o melhor tratamento para você.</p>
          </div>
          <a href={`${contactInfo.whatsapp}?text=${encodeURIComponent(`Olá! Gostaria de mais informações sobre os serviços.`)}`} target="_blank" rel="noopener noreferrer"
             className="bg-[#1F6B52] hover:bg-[#2E7D63] text-white px-5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap">
            Falar com Especialista
          </a>
        </div>
      </div>
    </section>
  );
};

export default ModalitiesSection;
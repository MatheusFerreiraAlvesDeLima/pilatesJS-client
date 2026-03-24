import React from 'react';
import { Card } from './ui/Card';  // ✅ CORRIGIDO: ./ui/Card
import sobreImage from '../assets/sobre.webp';
import sobreImageMobile from '../assets/resized/sobre.webp';
import { contactInfo } from '../data/contactInfo';
import { FiSparkles, FiCheckCircle } from 'react-icons/fi';

export const AboutSection = () => {
  return (
    <section id="sobre-nos" className="py-8 sm:py-10 bg-gradient-to-b from-white to-[#F8FBF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="hidden lg:block">
            <Card hoverEffect={false} className="rounded-2xl overflow-hidden shadow-lg border border-[#1F6B52]/10">
              <img src={sobreImage} alt="Estúdio de Pilates" className="w-full h-full object-cover min-h-[400px]" loading="lazy" width="800" height="600" />
            </Card>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-3 border border-[#1F6B52]/20">
              <FiSparkles className="w-3 h-3 text-[#C6A75E]" />
              <span className="text-[10px] font-semibold text-[#1F6B52] uppercase tracking-wider">Sobre Nós</span>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-[#1C1C1C]">
              Seu Espaço de <span className="text-[#1F6B52]">Transformação</span>
            </h2>

            <p className="text-xs sm:text-sm text-[#4A4A4A] mb-3 leading-relaxed">
              Bem-vindo ao <strong className="text-[#1F6B52]">{contactInfo.studioName}</strong>, um espaço pensado especialmente para o seu bem-estar. Com mais de 10 anos de experiência, somos especialistas em transformar vidas através do método Pilates.
            </p>

            <p className="text-xs sm:text-sm text-[#4A4A4A] mb-5 leading-relaxed">
              Oferecemos aulas <strong className="text-[#1F6B52]">100% personalizadas</strong>, combinando técnicas tradicionais e contemporâneas para fortalecer seu corpo, melhorar sua postura e elevar sua qualidade de vida.
            </p>

            <div className="mb-5 lg:hidden">
              <Card hoverEffect={false} className="rounded-xl overflow-hidden shadow-md border border-[#1F6B52]/10">
                <div className="aspect-[4/3] relative">
                  <img src={sobreImageMobile} alt="Estúdio de Pilates" className="absolute inset-0 w-full h-full object-cover" loading="lazy" decoding="async" width="400" height="300" />
                </div>
              </Card>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { title: "Profissionais Certificados", desc: "Equipe experiente e altamente qualificada" },
                { title: "Equipamentos Premium", desc: "Estrutura moderna e tecnologia de ponta" },
                { title: "Ambiente Exclusivo", desc: "Conforto, privacidade e atenção individual" },
                { title: "Resultados Comprovados", desc: "Acompanhamento contínuo e evolução real" }
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="p-1.5 rounded-lg bg-[#F4F1E8] text-[#C6A75E] shrink-0">
                    <FiCheckCircle size={14} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1C1C1C]">{item.title}</h4>
                    <p className="text-[10px] text-[#4A4A4A]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
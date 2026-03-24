import React from 'react';
import { 
  FiSparkles, 
  FiUsers, 
  FiTarget, 
  FiHeart, 
  FiActivity, 
  FiCheckCircle
} from 'react-icons/fi';
import { FaStethoscope, FaChair, FaShower, FaCar, FaWind } from 'react-icons/fa';

import fotoPrincipal from "../assets/estudio.webp";
import fotoPrincipalMobile from "../assets/resized/estudio.webp";
import segundaImagem from '../assets/segunda.webp';
import segundaImagemMobile from '../assets/resized/segunda.webp';
import terceiraImagem from '../assets/terceira.jpg';
import terceiraImagemMobile from '../assets/resized/terceira.jpg';
import quartaImagem from '../assets/quarta.webp';
import quartaImagemMobile from '../assets/resized/quarta.webp';
import quintaImagem from '../assets/banheiro.webp';
import quintaImagemMobile from '../assets/resized/banheiro.webp';

const OptimizedImage = ({ src, srcMobile, alt, className, priority = false, width, height, sizes = "(max-width: 1024px) 100vw, 33vw" }) => {
  return (
    <img
      srcSet={`${srcMobile} ${width}w, ${src} ${width * 2}w`}
      sizes={sizes}
      src={src}
      alt={alt}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchpriority={priority ? 'high' : 'auto'}
      width={width}
      height={height}
    />
  );
};

export const StudioSection = () => {
  const colors = {
    greenDark: '#1F6B52',
    greenMedium: '#2E7D63',
    greenLight: '#EAF4EF',
    greenPale: '#F8FBF9',
    goldMain: '#C6A75E',
    goldDark: '#B8963F',
    beigeLight: '#F4F1E8',
    textDark: '#1C1C1C',
    textGray: '#4A4A4A',
    white: '#FFFFFF'
  };

  const features = [
    { icon: FaStethoscope, label: 'Fisioterapia', description: 'Especializada' },
    { icon: FiSparkles, label: 'Massagem', description: 'Relaxante' },
    { icon: FaWind, label: 'Climatizado', description: 'Controlado' },
    { icon: FaShower, label: 'Banheiros', description: 'Com chuveiro' },
    { icon: FaCar, label: 'Estacionamento', description: 'Gratuito' },
    { icon: FaChair, label: 'Ambiente', description: 'Acolhedor' }
  ];

  return (
    <section id="sobre" className="py-6 sm:py-8 md:py-10 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-2 border" 
               style={{ backgroundColor: colors.greenLight, borderColor: `${colors.greenDark}20` }}>
            <FiSparkles className="w-3 h-3" style={{ color: colors.goldMain }} />
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: colors.greenDark }}>
              Nosso Espaço & Diferenciais
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-1" style={{ color: colors.textDark }}>
            Conheça Nossa <span style={{ color: colors.greenDark }}>Estrutura</span>
          </h2>
          <p className="text-xs sm:text-sm max-w-xl mx-auto" style={{ color: colors.textGray }}>
            Equipamentos modernos e ambiente acolhedor para seu bem-estar
          </p>
        </div>

        <div className="mb-6 text-center max-w-3xl mx-auto">
          <p className="text-xs sm:text-sm leading-relaxed" style={{ color: colors.textGray }}>
            <span className="font-semibold" style={{ color: colors.greenDark }}>E C Pilates & Fisioterapia</span> é um espaço completo, moderno e cuidadosamente planejado para oferecer uma experiência única de cuidado, saúde e bem-estar.
          </p>
          <p className="text-xs sm:text-sm leading-relaxed mt-2" style={{ color: colors.textGray }}>
            Mais do que um studio de Pilates, somos uma clínica que une Fisioterapia e Pilates garantindo segurança, acompanhamento profissional e resultados reais para cada aluno.
          </p>
          <p className="text-xs sm:text-sm leading-relaxed mt-2" style={{ color: colors.textGray }}>
            Nosso ambiente é amplo, acolhedor e equipado, pensado para que você se sinta confortável, seguro(a) e bem cuidado(a) em todas as etapas do seu atendimento.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-3 mb-6">
          <div className="lg:w-7/12 relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300" style={{ backgroundColor: colors.greenLight }}>
            <OptimizedImage
              src={fotoPrincipal}
              srcMobile={fotoPrincipalMobile}
              alt="Visão geral do estúdio de pilates com equipamentos modernos"
              className="w-full h-full object-cover min-h-[180px] lg:min-h-[240px] xl:min-h-[260px] hover:scale-105 transition-transform duration-700"
              priority={false}
              width={475}
              height={317}
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
          </div>

          <div className="lg:w-5/12 grid grid-cols-2 gap-2">
            <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5" style={{ backgroundColor: colors.greenLight }}>
              <OptimizedImage
                src={segundaImagem}
                srcMobile={segundaImagemMobile}
                alt="Equipamento de pilates reformer premium"
                className="w-full h-full object-cover aspect-[4/3] hover:scale-110 transition-transform duration-500"
                priority={false}
                width={310}
                height={233}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5" style={{ backgroundColor: colors.greenLight }}>
              <OptimizedImage
                src={terceiraImagem}
                srcMobile={terceiraImagemMobile}
                alt="Ambiente do estúdio iluminado e organizado"
                className="w-full h-full object-cover aspect-[4/3] hover:scale-110 transition-transform duration-500"
                priority={false}
                width={310}
                height={233}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5" style={{ backgroundColor: colors.greenLight }}>
              <OptimizedImage
                src={quartaImagem}
                srcMobile={quartaImagemMobile}
                alt="Aula de pilates com instrutora especializada"
                className="w-full h-full object-cover aspect-[4/3] hover:scale-110 transition-transform duration-500"
                priority={false}
                width={310}
                height={233}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5" style={{ backgroundColor: colors.greenLight }}>
              <OptimizedImage
                src={quintaImagem}
                srcMobile={quintaImagemMobile}
                alt="Banheiro do estúdio com chuveiro"
                className="w-full h-full object-cover aspect-[4/3] hover:scale-110 transition-transform duration-500"
                priority={false}
                width={310}
                height={233}
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </div>
        </div>

        <div className="mb-6 p-5 rounded-xl border" style={{ backgroundColor: colors.greenLight, borderColor: `${colors.goldMain}20` }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">🏡</span>
            <h3 className="text-base sm:text-lg font-bold" style={{ color: colors.textDark }}>Estrutura completa para seu conforto</h3>
          </div>
          <p className="text-xs sm:text-sm mb-3" style={{ color: colors.textGray }}>
            Contamos com um espaço amplo e bem equipado, ideal para aulas personalizadas e acompanhadas de perto, respeitando as necessidades individuais de cada aluno.
          </p>
          <p className="text-xs sm:text-sm mb-2 font-medium" style={{ color: colors.textDark }}>Nosso espaço oferece:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs" style={{ color: colors.textGray }}>
            <li className="flex items-center gap-2"><FiCheckCircle className="w-3.5 h-3.5" style={{ color: colors.greenDark }} /><span>Equipamentos completos</span></li>
            <li className="flex items-center gap-2"><FiCheckCircle className="w-3.5 h-3.5" style={{ color: colors.greenDark }} /><span>Ambiente organizado</span></li>
            <li className="flex items-center gap-2"><FiCheckCircle className="w-3.5 h-3.5" style={{ color: colors.greenDark }} /><span>Banheiros feminino/masculino</span></li>
            <li className="flex items-center gap-2"><FiCheckCircle className="w-3.5 h-3.5" style={{ color: colors.greenDark }} /><span>Chuveiros</span></li>
            <li className="flex items-center gap-2 sm:col-span-2"><FiCheckCircle className="w-3.5 h-3.5" style={{ color: colors.greenDark }} /><span>Estacionamento próprio</span></li>
          </ul>
          <p className="text-xs sm:text-sm mt-3" style={{ color: colors.textGray }}>Tudo planejado para seu conforto desde a chegada.</p>
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded-full" style={{ backgroundColor: colors.beigeLight, color: colors.goldMain }}>
              <FiSparkles size={20} />
            </div>
            <h3 className="text-lg md:text-xl font-bold" style={{ color: colors.textDark }}>Nossos Diferenciais</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition-all group" style={{ backgroundColor: colors.white, borderColor: colors.greenLight }}>
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg transition-colors group-hover:bg-[#C6A75E] group-hover:text-white shrink-0" style={{ backgroundColor: colors.beigeLight, color: colors.goldMain }}>
                  <FiUsers size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold mb-1" style={{ color: colors.greenDark }}>Atendimento com profissionais qualificados</p>
                  <p className="text-xs leading-relaxed" style={{ color: colors.textGray }}>Aulas com olhar clínico, priorizando segurança e prevenção de lesões.</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition-all group" style={{ backgroundColor: colors.white, borderColor: colors.greenLight }}>
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg transition-colors group-hover:bg-[#C6A75E] group-hover:text-white shrink-0" style={{ backgroundColor: colors.beigeLight, color: colors.goldMain }}>
                  <FiTarget size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold mb-1" style={{ color: colors.greenDark }}>Aulas 100% Personalizadas</p>
                  <p className="text-xs leading-relaxed" style={{ color: colors.textGray }}>Respeitando dores, limitações, objetivos e nível de cada aluno.</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition-all group" style={{ backgroundColor: colors.white, borderColor: colors.greenLight }}>
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg transition-colors group-hover:bg-[#C6A75E] group-hover:text-white shrink-0" style={{ backgroundColor: colors.beigeLight, color: colors.goldMain }}>
                  <FiActivity size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold mb-1" style={{ color: colors.greenDark }}>Método com Foco em Resultados</p>
                  <p className="text-xs mb-1" style={{ color: colors.textGray }}>Pilates Terapêutico e Funcional para:</p>
                  <ul className="text-xs space-y-0.5" style={{ color: colors.textGray }}>
                    <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-gray-400"></div> Alívio de dores na coluna</li>
                    <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-gray-400"></div> Fortalecimento muscular</li>
                    <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-gray-400"></div> Correção postural</li>
                    <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-gray-400"></div> Mobilidade e qualidade de vida</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="p-4 rounded-xl border shadow-sm hover:shadow-md transition-all group" style={{ backgroundColor: colors.white, borderColor: colors.greenLight }}>
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-lg transition-colors group-hover:bg-[#C6A75E] group-hover:text-white shrink-0" style={{ backgroundColor: colors.beigeLight, color: colors.goldMain }}>
                  <FiHeart size={16} />
                </div>
                <div>
                  <p className="text-xs font-bold mb-1" style={{ color: colors.greenDark }}>Acompanhamento Humanizado</p>
                  <p className="text-xs leading-relaxed" style={{ color: colors.textGray }}>Atenção individual e correções durante todas as aulas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-10 text-center p-6 rounded-2xl border" style={{ background: `linear-gradient(to bottom right, ${colors.greenLight}, ${colors.white})`, borderColor: `${colors.goldMain}20` }}>
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="p-1.5 rounded-full shadow-sm bg-white" style={{ color: colors.goldMain }}>
              <FiHeart size={18} />
            </div>
            <h3 className="text-base md:text-lg font-bold" style={{ color: colors.textDark }}>Espaço para cuidar do corpo e da saúde</h3>
          </div>
          <p className="text-xs sm:text-sm max-w-3xl mx-auto leading-relaxed mb-2" style={{ color: colors.textGray }}>
            No <span className="font-bold" style={{ color: colors.greenDark }}>E C Pilates & Fisioterapia</span>, cada detalhe foi pensado para oferecer um ambiente seguro, profissional e acolhedor.
          </p>
          <p className="text-xs sm:text-sm max-w-3xl mx-auto italic mb-3" style={{ color: colors.textGray }}>
            Mais do que uma aula, uma experiência de cuidado e transformação.
          </p>
          <p className="text-sm font-bold tracking-wide" style={{ color: colors.goldMain }}>
            Respire. Conecte-se. Transforme.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mb-8">
          {features.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-3 border shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center text-center group" style={{ borderColor: `${colors.goldMain}20` }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300" style={{ backgroundColor: colors.beigeLight, color: colors.goldMain }}>
                  <Icon size={18} strokeWidth={1.5} />
                </div>
                <h3 className="font-bold text-xs mb-0.5" style={{ color: colors.textDark }}>{item.label}</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full border" style={{ color: colors.goldMain, backgroundColor: colors.beigeLight, borderColor: `${colors.goldMain}20` }}>
                  {item.description}
                </span>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border shadow-sm" style={{ backgroundColor: colors.greenLight, borderColor: `${colors.goldMain}20` }}>
            <div className="flex -space-x-1.5">
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] border shadow-sm" style={{ borderColor: `${colors.goldMain}30` }}>🏆</div>
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] border shadow-sm" style={{ borderColor: `${colors.goldMain}30` }}>⭐</div>
              <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] border shadow-sm" style={{ borderColor: `${colors.goldMain}30` }}>✨</div>
            </div>
            <span className="text-xs font-medium" style={{ color: colors.textDark }}>Estrutura premium</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(StudioSection);
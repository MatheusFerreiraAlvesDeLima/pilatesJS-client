import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Users, Award, Target, CheckCircle, Heart, Medal, Sparkles, ShieldCheck } from 'lucide-react';
import instrutoraImage from '../../assets/ela.webp';
import instrutoraImageMobile from '../../assets/resized/ela.webp';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export const InstructorSection = () => {
  const differentials = [
    "Reabilitação de dores na coluna",
    "Fortalecimento muscular consciente",
    "Correção postural",
    "Mobilidade e funcionalidade",
    "Qualidade de vida e bem-estar"
  ];

  const stats = [
    { label: "ANOS EXP.", value: "11+", icon: Calendar },
    { label: "PESSOAS", value: "1000+", icon: Users },
    { label: "DESDE", value: "2015", icon: Medal },
    { label: "DEDICAÇÃO", value: "100%", icon: Target },
  ];

  return (
    <section className="relative w-full py-8 sm:py-10 bg-stone-50 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[40%] h-[40%] bg-[#1F6B52]/10 rounded-full blur-3xl" />
        <div className="absolute top-[40%] -left-[10%] w-[30%] h-[30%] bg-[#C6A75E]/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl relative z-10">
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-center mb-5"
        >
          <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-2 border border-[#1F6B52]/20">
            <Sparkles className="w-3 h-3 text-[#C6A75E]" />
            <span className="text-[10px] font-semibold text-[#1F6B52] uppercase tracking-wider">
              Nossa Instrutora
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1C1C1C]">
            Profissional Especializada
          </h2>
          <p className="text-xs text-[#4A4A4A] max-w-xl mx-auto mt-1">
            Dedicação total à sua evolução e bem-estar através de métodos comprovados.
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
              <div>
                <h3 className="text-base lg:text-lg font-bold text-[#1C1C1C]">Evelyn Caroline do Amaral</h3>
                <p className="text-xs text-[#C6A75E] font-medium">Fisioterapeuta • Pilates Terapêutico & Funcional</p>
              </div>

              <div className="space-y-2 text-xs text-[#4A4A4A] leading-relaxed">
                <p>
                  <span className="font-semibold text-[#1F6B52]">Fisioterapeuta com mais de 11 anos de experiência</span> 
                  na área da saúde, atuando na promoção, prevenção e reabilitação funcional.
                </p>
                <p>
                  Fundadora do <span className="font-semibold text-[#1F6B52]">E C Pilates & Fisioterapia</span>, 
                  desenvolve um método de atendimento individualizado com resultados reais.
                </p>
                <p>
                  Desde <span className="font-bold">2015</span> dedica-se ao Pilates Terapêutico e Funcional, 
                  integrando técnicas da fisioterapia para qualidade de vida e fortalecimento corporal.
                </p>
              </div>

              <div className="bg-[#F4F1E8] border-l-4 border-[#C6A75E] p-2.5 rounded-r-lg">
                <div className="flex gap-2">
                  <Heart size={14} className="text-[#C6A75E] shrink-0 mt-0.5" />
                  <p className="text-[10px] text-[#1C1C1C] italic leading-relaxed">
                    Atendimentos na clínica e domiciliares com abordagem humanizada, segura e personalizada.
                  </p>
                </div>
              </div>

              <div className="bg-[#EAF4EF]/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Award size={14} className="text-[#C6A75E]" />
                  <h4 className="text-xs font-bold text-[#1C1C1C]">Diferencial Profissional</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                  {differentials.map((item, index) => (
                    <div key={index} className="flex items-center gap-1.5 bg-white/60 p-1.5 rounded-lg shadow-sm border border-[#1F6B52]/10">
                      <CheckCircle size={10} className="text-[#1F6B52] shrink-0" />
                      <span className="text-[9px] text-[#4A4A4A]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1 sm:hidden">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="bg-[#EAF4EF]/50 p-1 rounded-lg text-center border border-[#1F6B52]/10">
                      <Icon size={10} className="mx-auto text-[#1F6B52] mb-0.5" />
                      <div className="text-[10px] font-bold text-[#1C1C1C]">{stat.value}</div>
                      <div className="text-[7px] text-[#4A4A4A] font-medium">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div variants={fadeIn} className="lg:w-[35%] relative min-h-[350px] lg:min-h-[450px] order-1 lg:order-2">
            <picture>
              <source media="(max-width: 1023px)" srcSet={instrutoraImageMobile} />
              <img 
                src={instrutoraImage} 
                alt="Evelyn Caroline do Amaral - Fisioterapeuta e Instrutora de Pilates"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ objectPosition: 'center 100%' }}
                width={475}
                height={712}
                loading="eager"
                decoding="sync"
              />
            </picture>

            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/30" />

            <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-md border-l-4 border-[#1F6B52]">
              <div className="flex justify-between items-center mb-1">
                <div>
                  <p className="text-[9px] font-bold text-[#1F6B52] uppercase tracking-wider">Fundadora</p>
                  <p className="font-bold text-xs text-[#1C1C1C]">E C Pilates & Fisioterapia</p>
                </div>
                <div className="h-6 w-6 bg-[#EAF4EF] rounded-full flex items-center justify-center">
                  <ShieldCheck size={12} className="text-[#1F6B52]" />
                </div>
              </div>

              <div className="hidden sm:grid grid-cols-4 gap-1 mt-2 pt-2 border-t border-stone-100">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="text-center">
                      <Icon size={10} className="mx-auto text-[#1F6B52] mb-0.5" />
                      <div className="font-bold text-[10px] text-[#1C1C1C] leading-none">{stat.value}</div>
                      <div className="text-[7px] text-[#4A4A4A] font-medium mt-0.5">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
import React from 'react';
import { Sparkles } from 'lucide-react';

const equipamento1 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (43 de 233).webp', import.meta.url).href;
const equipamento2 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (18 de 233).webp', import.meta.url).href;
const equipamento3 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (111 de 233).webp', import.meta.url).href;
const equipamento4 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (132 de 233).webp', import.meta.url).href;
const equipamento5 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (133 de 233).webp', import.meta.url).href;
const equipamento6 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (135 de 233).webp', import.meta.url).href;
const equipamento7 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (136 de 233).webp', import.meta.url).href;
const equipamento8 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (93 de 233).webp', import.meta.url).href;

const EquipmentImage = ({ src, alt, index, width, height }) => (
  <img
    src={src}
    alt={alt}
    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
    width={width}
    height={height}
    loading={index < 2 ? "eager" : "lazy"}
    fetchPriority={index < 2 ? "high" : "auto"}
    decoding="async"
  />
);

export const EquipmentSectionDesktop = () => {
  const equipments = [
    { id: 1, image: equipamento1, alt: 'Reformer de Pilates', width: 400, height: 400 },
    { id: 2, image: equipamento2, alt: 'Cadillac de Pilates', width: 400, height: 400 },
    { id: 3, image: equipamento3, alt: 'Chair de Pilates', width: 400, height: 400 },
    { id: 4, image: equipamento4, alt: 'Barrel de Pilates', width: 400, height: 400 },
    { id: 5, image: equipamento5, alt: 'Aparelho de Pilates', width: 400, height: 400 },
    { id: 6, image: equipamento6, alt: 'Equipamento de Pilates', width: 400, height: 400 },
    { id: 7, image: equipamento7, alt: 'Studio de Pilates', width: 400, height: 400 },
    { id: 8, image: equipamento8, alt: 'Equipamento profissional', width: 400, height: 400 },
  ];

  return (
    <section className="py-12 bg-stone-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3 h-3 text-[#C6A75E]" />
            <span className="text-[10px] font-semibold text-[#1F6B52] uppercase">
              Estrutura
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#1C1C1C]">
            Equipamentos do Studio
          </h2>
          <p className="text-sm text-[#4A4A4A] max-w-xl mx-auto mt-2">
            Equipamentos profissionais de Pilates que garantem segurança,
            conforto e qualidade em cada exercício.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {equipments.map((item, index) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl shadow-md bg-white group hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <EquipmentImage
                src={item.image}
                alt={item.alt}
                index={index}
                width={item.width}
                height={item.height}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSectionDesktop;
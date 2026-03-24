import React from 'react';
import { Sparkles } from 'lucide-react';

const img1 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (43 de 233).webp', import.meta.url).href;
const img2 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (108 de 233).webp', import.meta.url).href;
const img3 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (111 de 233).webp', import.meta.url).href;
const img4 = new URL('../../assets/equipamentos/Estudio Pilates Evelyn (132 de 233).webp', import.meta.url).href;

export const EquipmentSectionMobile = () => {
  const equipments = [
    { id: 1, image: img1, alt: 'Reformer de Pilates' },
    { id: 2, image: img2, alt: 'Cadillac de Pilates' },
    { id: 3, image: img3, alt: 'Chair de Pilates' },
    { id: 4, image: img4, alt: 'Barrel de Pilates' },
  ];

  return (
    <section className="py-8 bg-stone-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-2">
            <Sparkles className="w-3 h-3 text-[#C6A75E]" />
            <span className="text-[10px] font-semibold text-[#1F6B52] uppercase">
              Estrutura
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#1C1C1C]">
            Equipamentos do Studio
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {equipments.map((item, index) => (
            <div 
              key={item.id} 
              className="overflow-hidden rounded-xl bg-white shadow-sm"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-40 object-cover"
                width={400}
                height={400}
                loading={index < 2 ? "eager" : "lazy"}
                fetchPriority={index < 2 ? "high" : "auto"}
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EquipmentSectionMobile;
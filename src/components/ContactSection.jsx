import React from 'react';
import { Card } from './ui/Card';  // ✅ CORRIGIDO: ./ui/Card
import { contactInfo } from '../data/contactInfo';
import { FiSparkles, FiMapPin, FiClock } from 'react-icons/fi';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

export const ContactSection = () => {
  const fullAddress = `${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.city}`;
  const mapsNavigationLink = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`;
  const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`;

  return (
    <section id="contato" className="py-8 sm:py-10 bg-gradient-to-b from-[#F8FBF9] to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-2 bg-[#EAF4EF] px-3 py-1.5 rounded-full mb-2 border border-[#1F6B52]/20">
            <FiSparkles className="w-3 h-3 text-[#C6A75E]" />
            <span className="text-[10px] font-semibold text-[#1F6B52] uppercase tracking-wider">Contato</span>
          </div>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#1C1C1C] mb-1">Venha Nos Visitar</h2>
          <p className="text-xs text-[#4A4A4A] max-w-xl mx-auto">Estamos prontos para receber você e iniciar sua transformação</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-5">
          <Card hoverEffect={true} className="p-4 border border-[#E5E7EB]">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-gradient-to-br from-[#2E7D63] to-[#1F6B52] w-10 h-10 rounded-lg flex items-center justify-center shadow-md"><FiMapPin size={16} className="text-white" /></div>
              <h3 className="text-sm font-bold text-[#1C1C1C]">Localização</h3>
            </div>
            <div className="space-y-1 mb-3">
              <p className="text-xs text-[#4A4A4A]">{contactInfo.address.street}</p>
              <p className="text-xs text-[#4A4A4A]">{contactInfo.address.neighborhood}</p>
              <p className="text-xs text-[#4A4A4A]">{contactInfo.address.city}</p>
              <p className="text-xs text-[#4A4A4A]">CEP: {contactInfo.address.cep}</p>
            </div>
            <a href={mapsNavigationLink} target="_blank" rel="noopener noreferrer" className="block w-full text-center bg-gradient-to-r from-[#C6A75E] to-[#B8963F] text-white py-2.5 rounded-lg text-xs font-semibold transition-all hover:shadow-md">Abrir no Google Maps</a>
            <div className="mt-3 rounded-lg overflow-hidden border border-[#E5E7EB] h-[150px]">
              <iframe title="Mapa" src={mapsEmbedUrl} width="100%" height="150" style={{ border: 0 }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </Card>

          <Card hoverEffect={true} className="p-4 border border-[#E5E7EB]">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-gradient-to-br from-[#2E7D63] to-[#1F6B52] w-10 h-10 rounded-lg flex items-center justify-center shadow-md"><FiClock size={16} className="text-white" /></div>
              <h3 className="text-sm font-bold text-[#1C1C1C]">Horários</h3>
            </div>
            <div className="space-y-1.5 mb-4">
              {contactInfo.schedules.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center py-1.5 border-b border-[#F0F0F0]">
                  <span className="text-xs text-[#4A4A4A]">{schedule.day}</span>
                  <span className={`text-xs font-semibold ${schedule.closed ? 'text-red-500' : 'text-[#1C1C1C]'}`}>{schedule.time}</span>
                </div>
              ))}
            </div>
            <a href={`tel:${contactInfo.phone.replace(/\D/g, '')}`} className="block w-full text-center bg-gradient-to-r from-[#2E7D63] to-[#1F6B52] text-white py-2.5 rounded-lg text-xs font-semibold transition-all hover:shadow-md">Ligar Agora</a>
          </Card>
        </div>

        <Card hoverEffect={false} className="p-4 border border-[#E5E7EB]">
          <h3 className="text-sm font-bold text-[#1C1C1C] mb-3 text-center">Fale Conosco</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-all border border-[#E5E7EB]">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#25D366]"><FaWhatsapp size={18} className="text-white" /></div>
              <div><div className="text-[10px] text-[#4A4A4A]">WhatsApp</div><div className="text-xs font-semibold text-[#1C1C1C]">{contactInfo.phone}</div></div>
            </a>
            <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-3 bg-white rounded-lg hover:shadow-md transition-all border border-[#E5E7EB]">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)' }}><FaInstagram size={18} className="text-white" /></div>
              <div><div className="text-[10px] text-[#4A4A4A]">Instagram</div><div className="text-xs font-semibold text-[#1C1C1C]">@studiofitnessevelyn</div></div>
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;
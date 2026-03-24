import React from 'react';
import { contactInfo } from '../data/contactInfo';
import { menuItems } from '../data/menuItems';
import logo from '../assets/Logo elegante de Pilates e Fisioterapia.png';
import { FaInstagram, FaFacebook } from 'react-icons/fa';
import { FiMapPin, FiPhone } from 'react-icons/fi';

export const Footer = () => {
  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${contactInfo.address.street}, ${contactInfo.address.neighborhood}, ${contactInfo.address.city}`)}`;

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10">
          
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <img src={logo} alt={contactInfo.studioName} className="w-10 h-10 sm:w-12 sm:h-12 object-contain" loading="lazy" />
              <div>
                <h3 className="font-bold text-sm sm:text-base text-white">{contactInfo.studioName}</h3>
                <p className="text-[10px] sm:text-xs text-gray-400">Saúde & Bem-estar</p>
              </div>
            </div>
            
            <div className="flex gap-2 mt-3">
              <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-600 w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110" aria-label="Instagram">
                <FaInstagram size={18} className="text-white" />
              </a>
              <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-blue-600 w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110" aria-label="Facebook">
                <FaFacebook size={18} className="text-white" />
              </a>
              <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-green-600 w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center transition-all hover:scale-110" aria-label="WhatsApp">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm sm:text-base mb-3 sm:mb-4 text-white">Links Rápidos</h4>
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-xs sm:text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm sm:text-base mb-3 sm:mb-4 text-white">Contato</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 group hover:text-emerald-400 transition-colors">
                  <FiMapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-[11px] sm:text-xs text-gray-400">
                    <p>{contactInfo.address.street}</p>
                    <p>{contactInfo.address.neighborhood}</p>
                    <p>{contactInfo.address.city}</p>
                    <p>CEP: {contactInfo.address.cep}</p>
                  </div>
                </a>
              </li>
              <li>
                <a href={`tel:${contactInfo.phone.replace(/\D/g, '')}`} className="flex items-center gap-2 group hover:text-emerald-400 transition-colors">
                  <FiPhone className="w-4 h-4 text-emerald-400" />
                  <span className="text-[11px] sm:text-xs text-gray-400">{contactInfo.phone}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm sm:text-base mb-3 sm:mb-4 text-white">Horário de Funcionamento</h4>
            <ul className="space-y-1.5">
              {contactInfo.schedules.map((schedule, index) => (
                <li key={index} className="text-[10px] sm:text-xs text-gray-400 flex justify-between">
                  <span>{schedule.day}</span>
                  <span className={schedule.closed ? 'text-red-400' : 'text-gray-300'}>{schedule.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-[10px] sm:text-xs text-gray-500">
            © {new Date().getFullYear()} {contactInfo.studioName}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React, { useState, useEffect } from 'react';
import { contactInfo } from '../data/contactInfo';
import { menuItems } from '../data/menuItems';
import logo from '../assets/Logo elegante de Pilates e Fisioterapia.png';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 60;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const openWhatsApp = () => {
    window.open(`${contactInfo.whatsapp}&text=Olá!%20Gostaria%20de%20agendar%20uma%20aula%20experimental%20de%20Pilates.`, '_blank');
    setIsMenuOpen(false);
  };

  const getHrefFromAction = (item) => {
    const map = { 'Início': '#inicio', 'Sobre': '#sobre', 'Benefícios': '#beneficios', 'Modalidades': '#modalidades', 'Instrutora': '#instrutora', 'Contato': '#contato' };
    return map[item.label] || '#';
  };

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center transition-all duration-500 ${isScrolled ? 'h-12' : 'h-14 lg:h-16'}`}>
          <button onClick={scrollToTop} className="flex items-center gap-1.5 transition-all duration-500 group" aria-label="Início">
            <img src={logo} alt={contactInfo.studioName} className={`w-auto object-contain transition-all duration-500 ${isScrolled ? 'h-7 sm:h-8' : 'h-8 sm:h-10 lg:h-12'}`} width="57" height="40" loading="eager" />
            <span className={`font-medium tracking-wide transition-all duration-300 hidden sm:inline ${isScrolled ? 'text-gray-800 text-xs sm:text-sm' : 'text-white text-xs sm:text-sm lg:text-base'}`}>
              Pilates & Fisioterapia
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {menuItems.map((item) => (
              <a key={item.label} href={getHrefFromAction(item)} onClick={(e) => { e.preventDefault(); if (item.label === 'Início') scrollToTop(); else scrollToSection(item.href.replace('#', '')); }} className={`text-[11px] font-medium transition-all duration-300 hover:text-emerald-600 ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                {item.label}
              </a>
            ))}
            <button onClick={openWhatsApp} className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-1.5 rounded-lg text-[11px] font-semibold hover:scale-105 hover:shadow-xl transition-all duration-300 shadow-lg ml-1">
              Agendar Aula
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-1.5 relative z-50" aria-label="Menu">
            <svg className="w-5 h-5" fill="none" stroke={isScrolled ? 'currentColor' : 'white'} viewBox="0 0 24 24">
              {isMenuOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-0 bg-white shadow-xl border-t border-gray-100 pt-14 pb-4">
          <div className="px-4 py-2 space-y-1">
            {menuItems.map((item) => (
              <a key={item.label} href={getHrefFromAction(item)} onClick={(e) => { e.preventDefault(); if (item.label === 'Início') scrollToTop(); else scrollToSection(item.href.replace('#', '')); }} className="block w-full text-left text-gray-800 text-sm font-medium py-2.5 px-3 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg transition-colors">
                {item.label}
              </a>
            ))}
            <button onClick={openWhatsApp} className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-3 rounded-lg font-semibold mt-2 hover:shadow-lg transition-all duration-300 text-sm">
              Agendar Aula Experimental
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

import React, { useState } from 'react';
import { NAVIGATION, BUSINESS_INFO } from '../constants';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const LogoFallback = ({ light = true }) => (
    <div className="flex items-center gap-2 group">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 ${light ? 'bg-evergreen text-parchment' : 'bg-parchment text-evergreen'}`}>
        <span className="material-symbols-outlined text-xl">grain</span>
      </div>
      <div className="flex flex-col">
        <span className={`font-serif text-2xl font-bold tracking-tight leading-none ${light ? 'text-evergreen' : 'text-parchment'}`}>Mestiça</span>
        <span className={`text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 ${light ? 'text-evergreen' : 'text-parchment'}`}>Gastrobar</span>
      </div>
    </div>
  );

  return (
    <>
      <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${isScrolled
        ? 'bg-parchment/95 backdrop-blur-md py-4 shadow-sm'
        : 'bg-transparent py-8'
        }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo - Light Background Version */}
          <a href="#" className="flex items-center group">
            {!logoError ? (
              <img
                src="logo_light_bg.png"
                alt={BUSINESS_INFO.name}
                className={`transition-all duration-300 object-contain ${isScrolled ? 'h-[53px] md:h-[64px]' : 'h-[75px] md:h-[85px]'}`}
                onError={() => setLogoError(true)}
              />
            ) : (
              <LogoFallback light={true} />
            )}
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {NAVIGATION.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-[11px] uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors text-evergreen"
              >
                {item.name}
              </a>
            ))}
            <a
              href="#reservas"
              className="bg-evergreen text-parchment px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-primary transition-all shadow-lg hover:scale-105 active:scale-95"
            >
              Reservar
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-evergreen"
            onClick={() => setMobileMenuOpen(true)}
          >
            <span className="material-symbols-outlined text-3xl">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-evergreen z-[150] flex flex-col items-center justify-center pt-16 transition-all duration-700 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-10'
        }`}>
        <button
          className="absolute top-8 right-6 text-parchment p-2"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="material-symbols-outlined text-4xl">close</span>
        </button>

        {/* Logo in mobile menu - Dark Background Version */}
        <div className="mb-12">
          {!logoError ? (
            <img
              src="logo_dark_bg.png"
              alt={BUSINESS_INFO.name}
              className="h-[75px] w-auto object-contain"
              onError={() => setLogoError(true)}
            />
          ) : (
            <LogoFallback light={false} />
          )}
        </div>

        <div className="flex flex-col items-center gap-6">
          {NAVIGATION.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-parchment text-4xl font-serif font-medium hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <a
            href="#reservas"
            className="mt-8 bg-primary text-parchment px-12 py-5 rounded-full text-lg font-bold uppercase tracking-widest shadow-2xl"
            onClick={() => setMobileMenuOpen(false)}
          >
            Reservar Agora
          </a>
        </div>
      </div>
    </>
  );
};

export default Header;

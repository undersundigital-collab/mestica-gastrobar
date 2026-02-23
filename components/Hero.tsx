
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-screen flex pt-44 md:pt-52 lg:pt-48 pb-20 overflow-hidden bg-parchment">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-evergreen/5 rounded-bl-[15vw] -z-0"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center relative z-10">
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-3 mb-4 md:mb-6 animate-fadeIn">
            <span className="h-[1px] w-8 bg-primary"></span>
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs">Vilamoura, Algarve</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-[5.5rem] font-serif font-semibold leading-[1.1] lg:leading-[1.05] mb-6 md:mb-8 text-evergreen">
            Sabor em <br />
            <span className="italic text-primary">Cada Detalhe</span>
          </h1>

          <p className="text-base md:text-lg xl:text-xl text-evergreen/70 max-w-lg mb-8 md:mb-10 leading-relaxed font-light">
            Uma fusão contemporânea de sabores rústicos e elegância moderna. No coração de Vilamoura, redescubra a arte da gastronomia global com alma portuguesa.
          </p>

          <div className="flex flex-wrap gap-4 md:gap-6">
            <a
              href={BUSINESS_INFO.reservationLink}
              className="bg-primary text-parchment px-8 md:px-10 py-4 md:py-5 rounded-full flex items-center gap-4 group transition-all hover:scale-105 shadow-xl shadow-primary/20"
            >
              <span className="font-bold tracking-[0.1em] text-[11px] md:text-sm uppercase">RESERVAR MESA</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </a>
            <a
              href="#menu"
              className="px-8 md:px-10 py-4 md:py-5 rounded-full border border-evergreen/20 flex items-center gap-4 hover:bg-evergreen hover:text-parchment transition-all"
            >
              <span className="font-bold tracking-[0.1em] text-[11px] md:text-sm uppercase">VER MENU</span>
            </a>
          </div>
        </div>

        <div className="relative group hidden lg:block">
          <div className="absolute -top-10 -right-10 w-full h-full border-2 border-primary/20 rounded-2xl group-hover:translate-x-4 group-hover:-translate-y-4 transition-transform duration-700"></div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-evergreen/10">
            <img
              src="udon_shrimps_small.webp"
              alt="Mestiça Dish"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            />
          </div>
          {/* Floating badge */}
          <div className="absolute bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl max-w-[240px] hidden xl:block backdrop-blur-md bg-white/90">
            <div className="flex items-center gap-1 text-primary mb-2">
              {[1, 2, 3, 4, 5].map(i => <span key={i} className="material-symbols-outlined text-xs fill-1">star</span>)}
            </div>
            <p className="text-sm font-medium italic text-evergreen">"Uma explosão de sabores que nos transporta para vários mundos."</p>
            <p className="text-[10px] uppercase tracking-widest font-bold mt-2 opacity-50">— Maria L., Local Guide</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

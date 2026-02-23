
import React from 'react';

const MenuSection: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-evergreen text-parchment relative overflow-hidden scroll-mt-24">
      {/* Visual background element */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
        <img src="https://picsum.photos/id/326/1000/1000" alt="Abstract Background" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-8 block">Descubra a Experiência</span>
        <h2 className="text-5xl md:text-7xl font-serif font-semibold mb-10">Nossa Carta</h2>
        <p className="text-xl text-parchment/70 font-light mb-16 max-w-2xl mx-auto leading-relaxed">
          Dos petiscos criados para partilhar à nossa seleção exclusiva de vinhos nacionais e cocktails de autor que desafiam o convencional.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <button className="w-full md:w-auto bg-primary text-parchment px-12 py-6 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-primary/90 transition-all shadow-xl group">
            <span className="material-symbols-outlined">description</span>
            <span className="hidden md:inline">MENU COMPLETO (PDF)</span>
            <span className="md:hidden">VER MENU (PDF)</span>
          </button>
          <button className="w-full md:w-auto border border-parchment/20 px-12 py-6 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-parchment hover:text-evergreen transition-all group">
            <span className="material-symbols-outlined">wine_bar</span>
            <span>CARTA DE VINHOS</span>
          </button>
        </div>

        <p className="mt-12 text-xs text-parchment/40 uppercase tracking-[0.2em]">Preços médios 15€ - 30€ p/pessoa</p>
      </div>
    </section>
  );
};

export default MenuSection;

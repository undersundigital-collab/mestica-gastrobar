
import React from 'react';

const Atmosphere: React.FC = () => {
   return (
      <section className="py-32 bg-parchment overflow-hidden">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
               <div>
                  <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Ambiente</span>
                  <h2 className="text-5xl md:text-7xl font-serif font-semibold mb-10 leading-tight">Um Espaço para <br /><span className="italic text-primary">Ficar</span></h2>
                  <p className="text-lg text-evergreen/70 font-light leading-relaxed mb-12 max-w-lg">
                     Desenhado para o convívio, o Mestiça oferece uma atmosfera de informalidade elegante. Onde as luzes suaves e o design orgânico convidam a longas conversas e momentos de partilha genuína.
                  </p>

                  <div className="space-y-8">
                     <div className="flex gap-6 items-start">
                        <div className="w-12 h-12 bg-evergreen/5 rounded-full flex items-center justify-center shrink-0">
                           <span className="material-symbols-outlined text-primary">groups</span>
                        </div>
                        <div>
                           <h4 className="font-serif text-2xl font-bold mb-1">Mesa de Partilha</h4>
                           <p className="text-sm text-evergreen/60">Ideal para grupos e encontros de amigos.</p>
                        </div>
                     </div>
                     <div className="flex gap-6 items-start">
                        <div className="w-12 h-12 bg-evergreen/5 rounded-full flex items-center justify-center shrink-0">
                           <span className="material-symbols-outlined text-primary">local_bar</span>
                        </div>
                        <div>
                           <h4 className="font-serif text-2xl font-bold mb-1">Cocktail Bar</h4>
                           <p className="text-sm text-evergreen/60">Um balcão vibrante onde a mixologia é protagonista.</p>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="relative">
                  <div className="rounded-2xl overflow-hidden shadow-2xl aspect-[4/5]">
                     <img src="https://picsum.photos/id/429/1000/1250" alt="Interior Details" className="w-full h-full object-cover" />
                  </div>
                  {/* Floating mini gallery */}
                  <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-2xl overflow-hidden border-8 border-parchment shadow-2xl hidden md:block">
                     <img src="https://picsum.photos/id/292/400/400" alt="Detail" className="w-full h-full object-cover" />
                  </div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Atmosphere;


import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Reservations: React.FC = () => {
  return (
    <section id="reservas" className="py-32 bg-evergreen text-parchment relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
           <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://picsum.photos/id/312/1000/1500" alt="Dining Table" className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                 <div className="text-center p-8 bg-black/20 backdrop-blur-md rounded-2xl border border-white/10">
                    <h3 className="text-4xl font-serif font-bold mb-4">Experiência <br />Gastronómica</h3>
                    <p className="text-sm opacity-80 max-w-xs mx-auto">Recomendamos reserva antecipada para garantir o seu lugar nesta viagem de sabores.</p>
                 </div>
              </div>
           </div>

           <div>
              <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Reservas</span>
              <h2 className="text-5xl md:text-7xl font-serif font-semibold mb-8 leading-tight">Assegure a <br />sua Mesa</h2>
              <p className="text-lg text-parchment/70 font-light mb-12 leading-relaxed">
                Junte-se a nós em Vilamoura. Aceitamos reservas através da plataforma TheFork para sua conveniência ou diretamente via telefone.
              </p>
              
              <div className="flex flex-col gap-6">
                 <a 
                   href={BUSINESS_INFO.reservationLink}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="bg-primary text-white py-6 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:scale-105 transition-all shadow-xl shadow-primary/20"
                 >
                    <span className="material-symbols-outlined">calendar_month</span>
                    <span>RESERVAR NO THEFORK</span>
                 </a>
                 <a 
                   href={`tel:${BUSINESS_INFO.phone.replace(/\s+/g, '')}`}
                   className="border border-parchment/20 py-6 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-4 hover:bg-parchment hover:text-evergreen transition-all"
                 >
                    <span className="material-symbols-outlined">call</span>
                    <span>{BUSINESS_INFO.phoneDisplay}</span>
                 </a>
              </div>

              <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-parchment/10 pt-10">
                 <div>
                    <h4 className="font-serif text-xl font-bold mb-2">Grupos</h4>
                    <p className="text-xs text-parchment/50">Para grupos superiores a 8 pessoas, contacte-nos telefonicamente.</p>
                 </div>
                 <div>
                    <h4 className="font-serif text-xl font-bold mb-2">Walk-ins</h4>
                    <p className="text-xs text-parchment/50">Clientes sem reserva são sempre bem-vindos mediante disponibilidade.</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Reservations;

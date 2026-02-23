
import React, { useState } from 'react';
import { BUSINESS_INFO, NAVIGATION } from '../constants';

const Footer: React.FC = () => {
   const [logoError, setLogoError] = useState(false);

   return (
      <footer className="bg-bg-dark text-parchment pt-32 pb-12 overflow-hidden relative">
         <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-parchment/20 to-transparent"></div>

         <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24 items-start">
            <div className="lg:col-span-1">
               {/* Official Logo - Dark Background Version with Fallback */}
               <div className="mb-8">
                  {!logoError ? (
                     <img
                        src="logo_dark_bg.png"
                        alt={BUSINESS_INFO.name}
                        className="h-[75px] md:h-[64px] w-auto object-contain"
                        onError={() => setLogoError(true)}
                     />
                  ) : (
                     <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-parchment text-evergreen flex items-center justify-center">
                           <span className="material-symbols-outlined text-xl">grain</span>
                        </div>
                        <div className="flex flex-col">
                           <span className="font-serif text-2xl font-bold tracking-tight leading-none text-parchment">Mestiça</span>
                           <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-60 text-parchment">Gastrobar</span>
                        </div>
                     </div>
                  )}
               </div>

               <p className="text-parchment/50 font-light leading-relaxed mb-8 italic">
                  "Onde os ingredientes contam histórias e a mesa é o ponto de encontro universal."
               </p>
               <div className="flex gap-4">
                  <a href={BUSINESS_INFO.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-parchment/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                     <svg viewBox="0 0 24 24" className="w-5 h-5 fill-parchment group-hover:fill-white transition-colors" xmlns="http://www.w3.org/2000/svg shadow-sm">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.919-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                     </svg>
                  </a>
               </div>
            </div>

            <div className="lg:col-start-3">
               <h4 className="font-serif text-2xl font-bold mb-8 tracking-widest text-primary">Navegação</h4>
               <ul className="space-y-4">
                  {NAVIGATION.map(item => (
                     <li key={item.name}>
                        <a href={item.href} className="text-sm font-light text-parchment/60 hover:text-parchment transition-colors uppercase tracking-widest">
                           {item.name}
                        </a>
                     </li>
                  ))}
               </ul>
            </div>

            <div className="lg:col-start-4">
               <h4 className="font-serif text-2xl font-bold mb-8 tracking-widest text-primary">Contacto</h4>
               <div className="space-y-6 text-sm font-light text-parchment/60">
                  <p className="flex gap-4">
                     <span className="material-symbols-outlined text-primary text-xl">location_on</span>
                     <span>{BUSINESS_INFO.address}</span>
                  </p>
                  <p className="flex gap-4">
                     <span className="material-symbols-outlined text-primary text-xl">call</span>
                     <span>{BUSINESS_INFO.phoneDisplay}</span>
                  </p>
                  <p className="flex gap-4">
                     <span className="material-symbols-outlined text-primary text-xl">mail</span>
                     <span>{BUSINESS_INFO.email}</span>
                  </p>
               </div>
            </div>
         </div>

         <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-30">
               © 2026 MESTIÇA GASTROBAR. TODOS OS DIREITOS RESERVADOS.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold opacity-30">
               <a href="#" className="hover:opacity-100 transition-opacity">Privacidade</a>
               <a href="#" className="hover:opacity-100 transition-opacity">Termos</a>
               <a href="#" className="hover:opacity-100 transition-opacity">Livro de Reclamações</a>
            </div>
         </div>

         {/* Visual footer text decoration */}
         <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[15vw] font-serif italic text-white/[0.02] pointer-events-none select-none uppercase">
            Mestiça Gastrobar
         </div>
      </footer>
   );
};

export default Footer;

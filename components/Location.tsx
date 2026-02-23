
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Location: React.FC = () => {
   return (
      <section id="localizacao" className="py-32 bg-parchment scroll-mt-24">
         <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-stretch">
               <div className="flex flex-col justify-between">
                  <div>
                     <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Localização</span>
                     <h2 className="text-5xl md:text-7xl font-serif font-semibold mb-10 leading-tight">Onde nos <br />encontrar</h2>

                     <div className="space-y-12">
                        <div className="flex gap-6 items-start">
                           <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
                           <div>
                              <h4 className="font-serif text-2xl font-bold mb-2">Morada</h4>
                              <p className="text-evergreen/70 leading-relaxed">
                                 {BUSINESS_INFO.address}
                              </p>
                              <a
                                 href={BUSINESS_INFO.googleMaps}
                                 target="_blank"
                                 rel="noopener noreferrer"
                                 className="inline-block mt-4 text-primary font-bold text-xs uppercase tracking-widest hover:underline"
                              >
                                 VER NO GOOGLE MAPS
                              </a>
                           </div>
                        </div>

                        <div className="flex gap-6 items-start">
                           <span className="material-symbols-outlined text-primary text-3xl">schedule</span>
                           <div>
                              <h4 className="font-serif text-2xl font-bold mb-4">Horário</h4>
                              <div className="space-y-4 max-w-sm">
                                 {BUSINESS_INFO.hours.map((h, i) => (
                                    <div key={i} className={`flex gap-12 items-center text-sm ${h.status ? 'text-primary font-bold italic' : 'text-evergreen/70'}`}>
                                       <span className="w-32 flex-shrink-0">{h.days}</span>
                                       {h.status ? (
                                          <span className="flex-grow">{h.status}</span>
                                       ) : (
                                          <span className="flex-grow">
                                             {h.lunch} / {h.dinner}
                                          </span>
                                       )}
                                    </div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               <div className="h-[500px] lg:h-auto rounded-2xl overflow-hidden shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-1000 group">
                  <iframe
                     src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3182.5907482164043!2d-8.123703299999999!3d37.091052999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ab5d9049d2a59%3A0x44ddfeb8a4b894f1!2sMesti%C3%A7a%20gastrobar!5e0!3m2!1spt-PT!2spt!4v1771595182232!5m2!1spt-PT!2spt"
                     width="100%"
                     height="100%"
                     style={{ border: 0 }}
                     allowFullScreen
                     loading="lazy"
                     referrerPolicy="no-referrer-when-downgrade"
                     title="Mestiça Gastrobar Location"
                  ></iframe>
                  <div className="absolute inset-0 bg-evergreen/10 pointer-events-none group-hover:opacity-0 transition-opacity"></div>
               </div>
            </div>
         </div>
      </section>
   );
};

export default Location;

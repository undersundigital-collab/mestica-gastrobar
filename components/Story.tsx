
import React from 'react';

const Story: React.FC = () => {
  return (
    <section id="conceito" className="py-32 bg-parchment relative overflow-hidden scroll-mt-24">
      {/* Decorative texture background */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0c3d31 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-6 pt-12">
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl hover:-translate-y-2 transition-transform duration-500">
                <img src="https://picsum.photos/id/192/600/800" alt="Fusion Ingredients" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-square shadow-xl hover:-translate-y-2 transition-transform duration-500">
                <img src="https://picsum.photos/id/225/600/600" alt="Kitchen Action" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden aspect-square shadow-xl hover:-translate-y-2 transition-transform duration-500">
                <img src="https://picsum.photos/id/42/600/600" alt="Atmosphere" className="w-full h-full object-cover" />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[3/4] shadow-xl hover:-translate-y-2 transition-transform duration-500">
                <img src="https://picsum.photos/id/102/600/800" alt="Cocktails" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
          {/* Accent circle */}
          <div className="absolute -z-10 -bottom-20 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-6 block">O Nosso Conceito</span>
          <h2 className="text-5xl md:text-7xl font-serif font-semibold leading-[0.9] mb-10 text-evergreen">
            Onde Mundos <br /><span className="italic text-primary">se Encontram</span>
          </h2>

          <div className="space-y-6 text-lg text-evergreen/80 leading-relaxed font-light">
            <p>
              Mestiça Gastrobar nasce da ideia de mistura — de culturas, sabores, memórias e técnicas. O próprio nome “Mestiça” carrega esse significado: algo que não pertence a um único lugar, mas que resulta da fusão de vários mundos.
            </p>
            <p>
              Em Vilamoura, o nosso restaurante assume essa identidade híbrida e transforma-a numa experiência contemporânea, ousada e acolhedora. Influências globais com referências afro-atlânticas, apontamentos japoneses e técnicas europeias reinterpretadas com sensibilidade moderna.
            </p>
            <p className="font-serif italic text-2xl text-evergreen mt-10">
              "Não se trata de uma fusão forçada, mas de um diálogo natural entre ingredientes e tradições."
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 mt-16 border-t border-evergreen/10 pt-10">
            <div>
              <h4 className="font-serif text-2xl font-bold mb-2">Hospitalidade</h4>
              <p className="text-sm text-evergreen/60">Autêntica, próxima e humana, refletindo o espírito português.</p>
            </div>
            <div>
              <h4 className="font-serif text-2xl font-bold mb-2">Criatividade</h4>
              <p className="text-sm text-evergreen/60">Contraste nos pratos e equilíbrio na composição de autor.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Story;

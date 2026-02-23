
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SIGNATURE_DISHES } from '../constants';

const SignatureDishes: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsToShow, setItemsToShow] = useState(1);

  // Determine how many items to show based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsToShow(3);
      } else if (window.innerWidth >= 768) {
        setItemsToShow(2);
      } else {
        setItemsToShow(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalItems = SIGNATURE_DISHES.length;
  const maxIndex = Math.max(0, totalItems - itemsToShow);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const showNavigation = totalItems > itemsToShow;

  return (
    <section id="pratos" className="py-24 bg-evergreen text-parchment overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Assinaturas do Chef</span>
            <h2 className="text-5xl md:text-7xl font-serif font-semibold leading-tight">Escolhas do<br />Paladar</h2>
          </div>

          {showNavigation && (
            <div className="hidden md:flex gap-4">
              <button
                onClick={handlePrev}
                className="w-14 h-14 rounded-full border border-parchment/20 flex items-center justify-center hover:bg-parchment hover:text-evergreen transition-all group shrink-0"
                aria-label="Anterior"
              >
                <span className="material-symbols-outlined group-active:scale-90">chevron_left</span>
              </button>
              <button
                onClick={handleNext}
                className="w-14 h-14 rounded-full border border-parchment/20 flex items-center justify-center hover:bg-parchment hover:text-evergreen transition-all group shrink-0"
                aria-label="Próximo"
              >
                <span className="material-symbols-outlined group-active:scale-90">chevron_right</span>
              </button>
            </div>
          )}
        </div>

        <div className="relative">
          <motion.div
            animate={{ x: `calc(-${currentIndex * (100 / itemsToShow)}% - ${currentIndex * 32 / itemsToShow}px)` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex gap-8"
          >
            {SIGNATURE_DISHES.map((dish) => (
              <div
                key={dish.id}
                className="flex-shrink-0 group relative"
                style={{ width: itemsToShow === 1 ? '100%' : `calc(${(100 / itemsToShow)}% - ${(itemsToShow - 1) * 32 / itemsToShow}px)` }}
              >
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-0 bg-parchment/5">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                  />
                  {/* Enhanced Base Gradient for permanent text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                  {/* Content Overlay - Permanent Visibility */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <h3 className="text-3xl font-serif font-semibold mb-3">{dish.title}</h3>
                    <p className="text-parchment/90 font-light leading-relaxed text-sm">
                      {dish.description}
                    </p>
                    {/* Animated Underline: Small by default, full on hover */}
                    <div className="h-[2px] w-12 bg-primary mt-6 group-hover:w-full transition-all duration-700 ease-in-out"></div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation for Mobile - Arrows + Dots */}
        <div className="flex md:hidden items-center justify-center gap-6 mt-12">
          {showNavigation && (
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-parchment/20 flex items-center justify-center active:bg-parchment active:text-evergreen transition-all"
              aria-label="Anterior"
            >
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
          )}

          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-8 bg-primary' : 'w-2 bg-parchment/20'}`}
                aria-label={`Ir para slide ${i + 1}`}
              />
            ))}
          </div>

          {showNavigation && (
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-parchment/20 flex items-center justify-center active:bg-parchment active:text-evergreen transition-all"
              aria-label="Próximo"
            >
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          )}
        </div>

        {/* Desktop Layout - Side by Side Link and Navigation */}
        <div className="hidden md:flex justify-between items-center mt-12">
          <a
            href="#menu"
            className="inline-flex items-center gap-4 text-primary font-bold uppercase tracking-[0.3em] text-xs group"
          >
            <span>Explorar Menu Completo</span>
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">restaurant_menu</span>
          </a>

          <div className="flex gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${currentIndex === i ? 'w-8 bg-primary' : 'w-2 bg-parchment/20'}`}
                aria-label={`Ir para slide ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Mobile-only Link (Stacked) */}
        <div className="md:hidden mt-20 text-center">
          <a
            href="#menu"
            className="inline-flex items-center gap-4 text-primary font-bold uppercase tracking-[0.3em] text-xs group"
          >
            <span>Explorar Menu Completo</span>
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">restaurant_menu</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default SignatureDishes;

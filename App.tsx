
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import SignatureDishes from './components/SignatureDishes';
import MenuSection from './components/MenuSection';
import Atmosphere from './components/Atmosphere';
import Reservations from './components/Reservations';
import Location from './components/Location';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import { BUSINESS_INFO } from './constants';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showStickyButton, setShowStickyButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      setIsScrolled(scrollPos > 20);

      const conceitoSection = document.getElementById('conceito');
      if (conceitoSection) {
        const rect = conceitoSection.getBoundingClientRect();
        // Show button only when the user is 50% through the section
        // Condition: The top of the section has scrolled up past the midpoint of the screen
        setShowStickyButton(rect.top < window.innerHeight - (rect.height / 2));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Schema.org JSON-LD for LocalBusiness */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": BUSINESS_INFO.name,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Caminho das Alfarrobeiras",
            "addressLocality": "Vilamoura",
            "postalCode": "8125-406",
            "addressCountry": "PT"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "37.0769",
            "longitude": "-8.1184"
          },
          "url": "https://mesticagastrobar.pt",
          "telephone": BUSINESS_INFO.phone,
          "servesCuisine": "Fusion, Portuguese",
          "priceRange": "$$",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              "opens": "12:30",
              "closes": "22:30"
            }
          ]
        })}
      </script>

      <Header isScrolled={isScrolled} />

      <main>
        <Hero />
        <SignatureDishes />
        <Story />
        <MenuSection />
        <Atmosphere />
        <Reservations />
        <Location />
      </main>

      {/* Floating Action Button - Mobile Only */}
      <div className={`fixed bottom-6 right-6 z-[90] lg:hidden transition-all duration-500 transform ${showStickyButton ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <a
          href={BUSINESS_INFO.reservationLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-primary text-parchment h-16 w-16 rounded-full flex items-center justify-center shadow-2xl animate-bounce"
        >
          <span className="material-symbols-outlined">calendar_month</span>
        </a>
      </div>

      <Footer />
      <CookieConsent />
    </div>
  );
};

export default App;

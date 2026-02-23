
import React, { useState, useEffect } from 'react';

const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] w-[calc(100%-48px)] max-w-lg">
      <div className="bg-evergreen text-parchment p-8 rounded-2xl shadow-2xl border border-white/10 backdrop-blur-xl">
        <div className="flex flex-col gap-6">
          <div className="flex items-start gap-4">
             <span className="material-symbols-outlined text-primary text-3xl">cookie</span>
             <div>
                <h4 className="font-serif text-xl font-bold mb-2">Cookies & Privacidade</h4>
                <p className="text-sm opacity-70 leading-relaxed">
                  Utilizamos cookies para melhorar a sua experiência no nosso site. Ao navegar, está a aceitar a nossa política de privacidade de acordo com o RGPD.
                </p>
             </div>
          </div>
          <div className="flex gap-4">
             <button 
               onClick={handleAccept}
               className="flex-1 bg-primary text-white py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:opacity-90 transition-opacity"
             >
                ACEITAR TODOS
             </button>
             <button 
               onClick={() => setIsVisible(false)}
               className="flex-1 border border-white/20 py-3 rounded-full font-bold uppercase tracking-widest text-[10px] hover:bg-white/5 transition-colors"
             >
                FECHAR
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={uiTranslations.backToTop[lang]}
      title={uiTranslations.backToTop[lang]}
      className="fixed bottom-6 end-6 z-40 p-3 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-105 cursor-pointer"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};

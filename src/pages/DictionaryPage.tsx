import React, { useEffect, useMemo, useState } from 'react';
import { BookA, Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { glossaryTerms } from '../data/glossaryData';

export const DictionaryPage: React.FC = () => {
  const { lang } = useLanguage();
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = lang === 'en' ? 'Tech Dictionary | TECH PATH' : 'القاموس التقني | TECH PATH';
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return glossaryTerms;
    return glossaryTerms.filter((t) =>
      [t.term, t.arabicTerm, t.definition.en, t.definition.ar, t.category.en, t.category.ar]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
            <BookA className="w-4 h-4" />
            <span>{lang === 'en' ? 'Arabic-English Glossary' : 'قاموس عربي - إنجليزي'}</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
            {lang === 'en' ? 'Tech Dictionary' : 'القاموس التقني'}
          </h1>
          <p className="text-sm sm:text-base text-[#94A3B8]">
            {lang === 'en'
              ? 'Beginner-friendly definitions and real-world examples for essential technology terms.'
              : 'تعريفات مبسطة وأمثلة عملية لأهم المصطلحات التقنية باللغتين العربية والإنجليزية.'}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === 'en' ? 'Search terms...' : 'ابحث عن مصطلح...'}
            className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((item) => (
          <div key={item.id} className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-lg text-[#F8FAFC]">{item.term}</h2>
                <div className="text-sm font-medium text-[#22D3EE]">{item.arabicTerm}</div>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#94A3B8] shrink-0">
                {item.category[lang]}
              </span>
            </div>
            <p className="text-sm text-[#94A3B8] leading-relaxed">{item.definition[lang]}</p>
            <div className="p-3 rounded-xl bg-[#071426]/80 border border-slate-800 text-xs text-slate-300">
              <span className="font-semibold text-[#22D3EE]">
                {lang === 'en' ? 'Example: ' : 'مثال: '}
              </span>
              {item.example[lang]}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

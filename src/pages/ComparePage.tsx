import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, ExternalLink } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getSpecializationBySlug, specializations } from '../data/specializations';

export const ComparePage: React.FC = () => {
  const { lang } = useLanguage();
  const [slugA, setSlugA] = useState('web-development');
  const [slugB, setSlugB] = useState('mobile-development');

  useEffect(() => {
    document.title = lang === 'en' ? 'Compare Fields | TECH PATH' : 'مقارنة التخصصات | TECH PATH';
  }, [lang]);

  const specA = getSpecializationBySlug(slugA) || specializations[0];
  const specB = getSpecializationBySlug(slugB) || specializations[1];

  const rows = [
    {
      label: { en: 'Core Focus', ar: 'التركيز الأساسي' },
      a: specA.shortDescription[lang],
      b: specB.shortDescription[lang],
    },
    {
      label: { en: 'Key Skills', ar: 'المهارات الرئيسية' },
      a: specA.keySkills[lang].join(' • '),
      b: specB.keySkills[lang].join(' • '),
    },
    {
      label: { en: 'Programming Languages', ar: 'لغات البرمجة' },
      a: specA.programmingLanguages.map((p) => p.name).join(', '),
      b: specB.programmingLanguages.map((p) => p.name).join(', '),
    },
    {
      label: { en: 'Career Roles', ar: 'الفرص الوظيفية' },
      a: specA.careers.map((c) => c.title[lang]).join(' • '),
      b: specB.careers.map((c) => c.title[lang]).join(' • '),
    },
    {
      label: { en: 'Free Courses Available', ar: 'الدورات المجانية المتاحة' },
      a: `${specA.courses.length} ${lang === 'en' ? 'verified courses' : 'دورات موثوقة'}`,
      b: `${specB.courses.length} ${lang === 'en' ? 'verified courses' : 'دورات موثوقة'}`,
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
          <ArrowLeftRight className="w-4 h-4" />
          <span>{lang === 'en' ? 'Side-by-Side Comparison' : 'مقارنة مباشرة'}</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
          {lang === 'en' ? 'Compare Technology Fields' : 'مقارنة التخصصات التقنية'}
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8]">
          {lang === 'en'
            ? 'Select any two specializations to compare required skills, languages, career roles, and learning resources.'
            : 'اختر أي تخصصين لمقارنة المهارات المطلوبة ولغات البرمجة والفرص الوظيفية ومصادر التعلم.'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <select
          value={slugA}
          onChange={(e) => setSlugA(e.target.value)}
          aria-label="First Specialization"
          className="px-4 py-3 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm font-semibold text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
        >
          {specializations.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name[lang]}
            </option>
          ))}
        </select>

        <select
          value={slugB}
          onChange={(e) => setSlugB(e.target.value)}
          aria-label="Second Specialization"
          className="px-4 py-3 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm font-semibold text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
        >
          {specializations.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name[lang]}
            </option>
          ))}
        </select>
      </div>

      <div className="glass-card rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-800 bg-[#0D1B30]/80 p-5 gap-4">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE] hidden md:block">
            {lang === 'en' ? 'Criteria' : 'المعيار'}
          </div>
          <div className="font-display font-bold text-lg text-[#F8FAFC] flex items-center justify-between gap-2">
            <span>{specA.name[lang]}</span>
            <Link to={`/${specA.slug}`} className="text-xs text-[#22D3EE] hover:underline inline-flex items-center gap-1">
              <span>{lang === 'en' ? 'View' : 'عرض'}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
          <div className="font-display font-bold text-lg text-[#F8FAFC] flex items-center justify-between gap-2">
            <span>{specB.name[lang]}</span>
            <Link to={`/${specB.slug}`} className="text-xs text-[#22D3EE] hover:underline inline-flex items-center gap-1">
              <span>{lang === 'en' ? 'View' : 'عرض'}</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>

        <div className="divide-y divide-slate-800/80">
          {rows.map((row, idx) => (
            <div key={idx} className="grid grid-cols-1 md:grid-cols-3 p-5 gap-4 text-sm">
              <div className="font-semibold text-[#22D3EE]">{row.label[lang]}</div>
              <div className="text-[#94A3B8] leading-relaxed">{row.a}</div>
              <div className="text-[#94A3B8] leading-relaxed">{row.b}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

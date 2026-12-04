import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiTranslations } from '../data/translations';
import { specializations } from '../data/specializations';
import { IconMapper } from '../components/IconMapper';
import { CourseCard } from '../components/CourseCard';

export const HomePage: React.FC = () => {
  const { lang, isRTL } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInterest, setSelectedInterest] = useState<string>('ai');
  const [resourceField, setResourceField] = useState<string>('all');
  const [resourceLevel, setResourceLevel] = useState<string>('all');
  const [resourceCert, setResourceCert] = useState<string>('all');
  const [showAllResources, setShowAllResources] = useState<boolean>(false);

  const filteredFields = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return specializations;
    return specializations.filter((spec) => {
      const haystack = [
        spec.name.en,
        spec.name.ar,
        spec.shortDescription.en,
        spec.shortDescription.ar,
        ...spec.keySkills.en,
        ...spec.keySkills.ar,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [searchQuery]);

  const suggestedSpecs = useMemo(() => {
    const interest = uiTranslations.pathFinder.interests.find((i) => i.id === selectedInterest);
    if (!interest) return [];
    return specializations.filter((s) => (interest.slugs as readonly string[]).includes(s.slug));
  }, [selectedInterest]);

  const allCourses = useMemo(() => {
    return specializations.flatMap((spec) =>
      spec.courses.map((course) => ({
        course,
        specSlug: spec.slug,
        specName: spec.name[lang],
      }))
    );
  }, [lang]);

  const filteredCourses = useMemo(() => {
    return allCourses.filter((item) => {
      if (resourceField !== 'all' && item.specSlug !== resourceField) return false;
      if (resourceLevel !== 'all' && item.course.level !== resourceLevel) return false;
      if (resourceCert !== 'all' && item.course.certificateType !== resourceCert) return false;
      return true;
    });
  }, [allCourses, resourceField, resourceLevel, resourceCert]);

  return (
    <div className="min-h-screen">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-tech-grid border-b border-slate-800/80">
        <div
          className="pointer-events-none absolute -top-40 start-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full opacity-25 blur-3xl"
          style={{ background: 'radial-gradient(circle, #2563EB 0%, #22D3EE 45%, transparent 75%)' }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D1B30]/90 border border-[#22D3EE]/30 text-xs sm:text-sm font-medium text-[#22D3EE] mb-6">
            <Sparkles className="w-4 h-4" />
            <span>{uiTranslations.hero.badge[lang]}</span>
          </div>

          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#F8FAFC] max-w-4xl mx-auto leading-[1.12]">
            {uiTranslations.hero.headline[lang]}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            {uiTranslations.hero.subheadline[lang]}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#fields"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-600/25 transition-all"
            >
              <span>{uiTranslations.hero.primaryCta[lang]}</span>
              <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
            </a>
            <a
              href="#path-finder"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D1B30] hover:bg-slate-800/80 border border-slate-700 text-[#F8FAFC] font-semibold text-sm sm:text-base transition-all"
            >
              <Compass className="w-4 h-4 text-[#22D3EE]" />
              <span>{uiTranslations.hero.secondaryCta[lang]}</span>
            </a>
          </div>
        </div>
      </section>

      {/* EXPLORE TECHNOLOGY FIELDS */}
      <section id="fields" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#F8FAFC]">
              {uiTranslations.fieldsSection.title[lang]}
            </h2>
            <p className="mt-2 text-[#94A3B8] text-sm sm:text-base">
              {uiTranslations.fieldsSection.subtitle[lang]}
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#94A3B8] absolute top-1/2 -translate-y-1/2 start-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={uiTranslations.fieldsSection.searchPlaceholder[lang]}
              className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-[#0D1B30] border border-slate-700/80 text-sm text-[#F8FAFC] placeholder-[#94A3B8] focus:outline-none focus:border-[#22D3EE]"
            />
          </div>
        </div>

        {filteredFields.length === 0 ? (
          <div className="glass-card rounded-2xl p-10 text-center text-[#94A3B8]">
            {uiTranslations.fieldsSection.noResults[lang]}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFields.map((spec) => (
              <div
                key={spec.id}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10"
                    style={{ backgroundColor: spec.accentGlow }}
                  >
                    <IconMapper
                      name={spec.iconName}
                      className="w-6 h-6"
                      style={{ color: spec.accentColor }}
                    />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                      {spec.name[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                      {spec.shortDescription[lang]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {spec.keySkills[lang].slice(0, 4).map((skill) => (
                      <span
                        key={skill}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/${spec.slug}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-[#0D1B30] hover:bg-[#2563EB] border border-slate-700/80 hover:border-[#2563EB] text-sm font-semibold text-[#F8FAFC] transition-all"
                >
                  <span>{uiTranslations.fieldsSection.exploreBtn[lang]}</span>
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* CHOOSE YOUR TECHNOLOGY PATH */}
      <section id="path-finder" className="bg-[#0D1B30]/50 border-y border-slate-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
              {uiTranslations.pathFinder.title[lang]}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
              {uiTranslations.pathFinder.subtitle[lang]}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 mb-8">
            {uiTranslations.pathFinder.interests.map((interest) => {
              const active = selectedInterest === interest.id;
              return (
                <button
                  key={interest.id}
                  onClick={() => setSelectedInterest(interest.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#2563EB] border-[#2563EB] text-white shadow-md shadow-blue-600/20'
                      : 'bg-[#071426] border-slate-700/80 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-500'
                  }`}
                >
                  {interest.label[lang]}
                </button>
              );
            })}
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#22D3EE]">
              {uiTranslations.pathFinder.suggestedTitle[lang]}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {suggestedSpecs.map((spec) => (
                <Link
                  key={spec.id}
                  to={`/${spec.slug}`}
                  className="glass-card rounded-2xl p-5 flex items-start gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border border-white/10"
                    style={{ backgroundColor: spec.accentGlow }}
                  >
                    <IconMapper
                      name={spec.iconName}
                      className="w-5 h-5"
                      style={{ color: spec.accentColor }}
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-display font-bold text-lg text-[#F8FAFC] group-hover:text-[#22D3EE] transition-colors">
                      {spec.name[lang]}
                    </h4>
                    <p className="mt-1 text-sm text-[#94A3B8]">{spec.shortDescription[lang]}</p>
                  </div>
                  <ArrowRight className={`w-5 h-5 text-[#94A3B8] group-hover:text-[#22D3EE] shrink-0 mt-1 ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              ))}
            </div>
            <p className="text-xs text-[#94A3B8]/80 pt-1">
              {uiTranslations.pathFinder.disclaimer[lang]}
            </p>
          </div>
        </div>
      </section>

      {/* WHY TECH PATH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
            {uiTranslations.whySection.title[lang]}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
            {uiTranslations.whySection.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {uiTranslations.whySection.items.map((item, idx) => (
            <div key={idx} className="glass-card rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#22D3EE]">
                {idx === 0 && <Layers className="w-5 h-5" />}
                {idx === 1 && <BookOpen className="w-5 h-5" />}
                {idx === 2 && <Award className="w-5 h-5" />}
                {idx === 3 && <CheckCircle2 className="w-5 h-5" />}
              </div>
              <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                {item.title[lang]}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{item.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR LEARNING RESOURCES */}
      <section id="resources" className="bg-[#0D1B30]/40 border-y border-slate-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
              {uiTranslations.resourcesSection.title[lang]}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
              {uiTranslations.resourcesSection.subtitle[lang]}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <select
              value={resourceField}
              onChange={(e) => setResourceField(e.target.value)}
              aria-label="Filter by Specialization"
              className="px-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
            >
              <option value="all">{uiTranslations.resourcesSection.allFields[lang]}</option>
              {specializations.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name[lang]}
                </option>
              ))}
            </select>

            <select
              value={resourceLevel}
              onChange={(e) => setResourceLevel(e.target.value)}
              aria-label="Filter by Level"
              className="px-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
            >
              <option value="all">{uiTranslations.resourcesSection.allLevels[lang]}</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <select
              value={resourceCert}
              onChange={(e) => setResourceCert(e.target.value)}
              aria-label="Filter by Certificate Type"
              className="px-4 py-2.5 rounded-xl bg-[#071426] border border-slate-700/80 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
            >
              <option value="all">{uiTranslations.resourcesSection.allCerts[lang]}</option>
              <option value="Free Certificate">{uiTranslations.resourcesSection.freeCertOnly[lang]}</option>
              <option value="Digital Badge">{uiTranslations.resourcesSection.digitalBadgeOnly[lang]}</option>
              <option value="Free Learning (Paid Exam)">{uiTranslations.resourcesSection.paidExamOnly[lang]}</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAllResources ? filteredCourses : filteredCourses.slice(0, 9)).map((item) => (
              <CourseCard
                key={item.course.id}
                course={item.course}
                fieldLabel={item.specName}
              />
            ))}
          </div>

          {filteredCourses.length > 9 && (
            <div className="mt-8 text-center">
              <button
                onClick={() => setShowAllResources((prev) => !prev)}
                className="px-6 py-2.5 rounded-xl bg-[#0D1B30] hover:bg-[#2563EB] border border-slate-700 hover:border-[#2563EB] text-sm font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
              >
                {showAllResources
                  ? (lang === 'en' ? 'Show Fewer Resources' : 'عرض مصادر أقل')
                  : (lang === 'en' ? `Show All ${filteredCourses.length} Resources` : `عرض جميع المصادر (${filteredCourses.length})`)}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* FREE CERTIFICATION OPPORTUNITIES */}
      <section id="certifications" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-10">
          <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
            {uiTranslations.certificationsSection.title[lang]}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#94A3B8]">
            {uiTranslations.certificationsSection.subtitle[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {uiTranslations.certificationsSection.cards.map((card, i) => (
            <div key={i} className="glass-card rounded-2xl p-6 space-y-3">
              <Award className="w-7 h-7 text-[#22D3EE]" />
              <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                {card.title[lang]}
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{card.desc[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#0D1B30]/40 border-y border-slate-800/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-[#F8FAFC] text-center mb-12">
            {uiTranslations.howItWorks.title[lang]}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {uiTranslations.howItWorks.steps.map((step) => (
              <div key={step.num} className="glass-card rounded-2xl p-6 space-y-3">
                <span className="font-mono text-2xl font-bold text-[#22D3EE]">{step.num}</span>
                <h3 className="font-display font-bold text-lg text-[#F8FAFC]">
                  {step.title[lang]}
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{step.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT THE INITIATIVE */}
      <section id="about" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-display font-bold text-3xl text-[#F8FAFC]">
          {uiTranslations.aboutSection.title[lang]}
        </h2>
        <p className="mt-4 text-base text-[#94A3B8] leading-relaxed">
          {uiTranslations.aboutSection.desc[lang]}
        </p>
      </section>
    </div>
  );
};

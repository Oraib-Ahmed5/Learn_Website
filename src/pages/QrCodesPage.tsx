import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, ExternalLink, QrCode } from 'lucide-react';
import { specializations } from '../data/specializations';
import { useLanguage } from '../context/LanguageContext';

export const QrCodesPage: React.FC = () => {
  const { lang } = useLanguage();
  const [baseUrl, setBaseUrl] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return 'https://tech-path.netlify.app';
  });

  useEffect(() => {
    document.title = lang === 'en' ? 'QR Codes | TECH PATH' : 'رموز QR | TECH PATH';
  }, [lang]);

  const cleanBase = baseUrl.replace(/\/+$/, '');

  const downloadQr = (slug: string) => {
    const canvas = document.getElementById(`qr-${slug}`) as HTMLCanvasElement | null;
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = pngUrl;
    link.download = `tech-path-${slug}-qr.png`;
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="max-w-3xl space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#22D3EE]/10 border border-[#22D3EE]/30 text-xs font-medium text-[#22D3EE]">
          <QrCode className="w-4 h-4" />
          <span>{lang === 'en' ? 'Campus Brochure & Poster Ready' : 'جاهز للطباعة على البروشورات واللوحات'}</span>
        </div>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F8FAFC]">
          {lang === 'en' ? 'Specialization QR Code Generator' : 'مولّد رموز QR للتخصصات'}
        </h1>
        <p className="text-sm sm:text-base text-[#94A3B8]">
          {lang === 'en'
            ? 'Enter your deployed public HTTPS URL below, then download individual high-resolution PNG QR codes for all 10 specialization routes.'
            : 'أدخل رابط الموقع العام المنشور أدناه، ثم قم بتحميل رموز QR بدقة عالية لكل تخصص من التخصصات العشرة.'}
        </p>

        <div className="pt-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#22D3EE] mb-2">
            {lang === 'en' ? 'Public Deployment Base URL' : 'الرابط العام للمنصة'}
          </label>
          <input
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://your-site.netlify.app"
            className="w-full max-w-lg px-4 py-2.5 rounded-xl bg-[#0D1B30] border border-slate-700 text-sm text-[#F8FAFC] focus:outline-none focus:border-[#22D3EE]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {specializations.map((spec) => {
          const fullUrl = `${cleanBase}/${spec.slug}`;
          return (
            <div key={spec.id} className="glass-card rounded-2xl p-5 flex flex-col items-center text-center gap-4">
              <div className="bg-white p-3 rounded-xl">
                <QRCodeCanvas
                  id={`qr-${spec.slug}`}
                  value={fullUrl}
                  size={160}
                  level="H"
                  includeMargin={false}
                />
              </div>

              <div className="space-y-1 w-full">
                <h2 className="font-display font-bold text-base text-[#F8FAFC] line-clamp-1">
                  {spec.name[lang]}
                </h2>
                <p className="font-mono text-xs text-[#22D3EE] truncate">{fullUrl}</p>
              </div>

              <div className="flex items-center gap-2 w-full">
                <button
                  onClick={() => downloadQr(spec.slug)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{lang === 'en' ? 'Download PNG' : 'تحميل PNG'}</span>
                </button>
                <Link
                  to={`/${spec.slug}`}
                  aria-label={`Open ${spec.name.en}`}
                  className="p-2 rounded-xl bg-[#0D1B30] border border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC]"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

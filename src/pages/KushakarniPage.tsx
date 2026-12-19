import { useEffect, useState } from 'react';
import { BookOpen, Download, ExternalLink, FileText, Mail } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/BrandIcons';

interface KushakarniPageProps {
  t: TranslationContent;
}

export function KushakarniPage({ t }: KushakarniPageProps) {
  const [catalogueAvailable, setCatalogueAvailable] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(SITE_CONFIG.assets.cataloguePdf, { method: 'HEAD' })
      .then((res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setCatalogueAvailable(
          res.ok && contentType.toLowerCase().includes('pdf')
        );
      })
      .catch(() => {
        if (active) setCatalogueAvailable(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const coverStyles = [
    {
      bg: 'bg-peacock-deep',
      border: 'border-gold-antique/70',
      titleColor: 'text-white',
      accentColor: 'text-gold-antique',
      subColor: 'text-turquoise-soft',
    },
    {
      bg: 'bg-ivory',
      border: 'border-gold-antique/70',
      titleColor: 'text-peacock-deep',
      accentColor: 'text-gold-muted',
      subColor: 'text-teal-dark',
    },
    {
      bg: 'bg-teal-dark',
      border: 'border-gold-antique/70',
      titleColor: 'text-white',
      accentColor: 'text-gold-antique',
      subColor: 'text-turquoise-soft',
    },
  ];

  return (
    <div>
      {/* Page Header with Authentic Uploaded Kushakarni Emblem */}
      <section className="bg-peacock-deep text-white border-b-2 border-gold-antique">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <div className="inline-flex items-center justify-center bg-white rounded-lg px-6 py-4 mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.18)] ring-1 ring-gold-antique/60 max-w-[260px] sm:max-w-[300px]">
            <img
              src={SITE_CONFIG.assets.kushakarniLogo}
              alt="Kushakarni Official Emblem"
              className="w-full h-auto max-h-28 object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-xs font-bold tracking-[0.2em] text-gold-antique uppercase mb-2">
            {SITE_CONFIG.shortName} · {SITE_CONFIG.established}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
            {t.kushakarni.pageTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base font-bold text-turquoise-soft tracking-wide">
            {t.kushakarni.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gold-antique mx-auto my-5" aria-hidden="true" />
          <p className="text-base leading-[1.8] text-white/90 max-w-3xl mx-auto">
            {t.kushakarni.intro}
          </p>
        </div>
      </section>

      {/* Three Publications Section */}
      <section className="bg-white border-b border-gold-antique/20 py-12 sm:py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-peacock-deep">
              {t.kushakarni.publicationsHeading}
            </h2>
            <div className="w-16 h-0.5 bg-gold-antique mx-auto mt-4" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {t.kushakarni.publications.map((pub, index) => {
              const style = coverStyles[index] || coverStyles[0];
              return (
                <article
                  key={pub.name}
                  className="bg-ivory/50 border border-gold-antique/35 rounded-lg overflow-hidden flex flex-col"
                >
                  {/* Dignified Scholarly Masthead Plate (no fabricated cover art) */}
                  <div
                    className={`${style.bg} aspect-[4/3] p-6 flex flex-col items-center justify-center text-center border-b ${style.border}`}
                  >
                    <p
                      className={`text-[11px] font-bold tracking-[0.22em] uppercase mb-3 ${style.accentColor}`}
                    >
                      {SITE_CONFIG.shortName} · {SITE_CONFIG.established}
                    </p>
                    <div
                      className={`w-12 h-px mb-4 bg-gold-antique/70`}
                      aria-hidden="true"
                    />
                    <h3
                      className={`font-display text-2xl sm:text-[26px] font-semibold leading-tight ${style.titleColor}`}
                    >
                      {pub.name}
                    </h3>
                    <p className={`mt-3 text-xs font-bold tracking-wider uppercase ${style.subColor}`}>
                      {pub.editionLabel}
                    </p>
                  </div>

                  {/* Publication Details */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-gold-muted mb-2">
                      {pub.frequency}
                    </p>
                    <p className="text-[15px] leading-[1.75] text-charcoal/90 flex-1">
                      {pub.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Submit Your Writing & Order/Enquiry Sections */}
      <section className="bg-ivory border-b border-gold-antique/20 py-12 sm:py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Writing Submission */}
            <article className="bg-white border border-gold-antique/35 rounded-lg p-7 sm:p-9 flex flex-col">
              <Mail className="w-6 h-6 text-peacock mb-4" aria-hidden="true" />
              <h2 className="font-display text-2xl font-semibold text-peacock-deep mb-3">
                {t.kushakarni.submitHeading}
              </h2>
              <p className="text-[15px] leading-[1.75] text-charcoal/90 mb-5 flex-1">
                {t.kushakarni.submitBody}
              </p>
              <p className="text-sm text-grey-muted mb-6">
                {t.common.emailLabel}:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-bold text-peacock-deep hover:text-peacock break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <a
                href={SITE_CONFIG.writingSubmissionMailto}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md bg-peacock text-white text-sm font-bold hover:bg-peacock-deep transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.kushakarni.submitBtn}</span>
              </a>
            </article>

            {/* Publication Ordering & Enquiries */}
            <article className="bg-white border border-gold-antique/35 rounded-lg p-7 sm:p-9 flex flex-col">
              <WhatsAppIcon className="w-6 h-6 text-peacock mb-4" />
              <h2 className="font-display text-2xl font-semibold text-peacock-deep mb-3">
                {t.kushakarni.orderHeading}
              </h2>
              <p className="text-[15px] leading-[1.75] text-charcoal/90 mb-6 flex-1">
                {t.kushakarni.orderBody}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <a
                  href={buildWhatsAppUrl(t.kushakarni.orderWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-md bg-peacock text-white text-sm font-bold hover:bg-peacock-deep transition-colors flex-1"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.kushakarni.orderWhatsAppBtn}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(t.kushakarni.enquireWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-md bg-white text-peacock-deep border border-peacock text-sm font-bold hover:bg-blue-grey transition-colors flex-1"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{t.kushakarni.enquireWhatsAppBtn}</span>
                </a>
              </div>
              {/* Clear temporary notice — no admin form link exposed */}
              <div className="pt-4 border-t border-blue-grey text-xs leading-relaxed text-grey-muted">
                <strong className="text-teal-dark">{t.kushakarni.orderFormNoticeTitle}:</strong>{' '}
                {t.kushakarni.orderFormNoticeBody}
              </div>
            </article>
          </div>

          {/* Book List & Publication Catalogue */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-6 lg:mt-8 items-stretch">
            {/* Book List */}
            <article className="bg-white border border-gold-antique/35 rounded-lg p-7 sm:p-8 flex flex-col">
              <BookOpen className="w-6 h-6 text-peacock mb-4" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-peacock-deep mb-2.5">
                {t.kushakarni.bookListHeading}
              </h2>
              <p className="text-sm leading-relaxed text-charcoal/85 mb-5 flex-1">
                {t.kushakarni.bookListBody}
              </p>
              {SITE_CONFIG.bookListUrl ? (
                <a
                  href={SITE_CONFIG.bookListUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-peacock text-white text-sm font-bold hover:bg-peacock-deep transition-colors w-full sm:w-auto self-start"
                >
                  <span>{t.kushakarni.bookListBtn}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <div className="bg-blue-grey/60 border border-gold-antique/25 rounded-md px-4 py-3 text-sm text-teal-dark leading-relaxed">
                  {t.kushakarni.bookListUnavailable}
                </div>
              )}
            </article>

            {/* Publication Catalogue PDF */}
            <article className="bg-white border border-gold-antique/35 rounded-lg p-7 sm:p-8 flex flex-col">
              <FileText className="w-6 h-6 text-peacock mb-4" aria-hidden="true" />
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-peacock-deep mb-2.5">
                {t.kushakarni.catalogueHeading}
              </h2>
              <p className="text-sm leading-relaxed text-charcoal/85 mb-5 flex-1">
                {t.kushakarni.catalogueBody}
              </p>
              {catalogueAvailable ? (
                <a
                  href={SITE_CONFIG.assets.cataloguePdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-peacock text-white text-sm font-bold hover:bg-peacock-deep transition-colors w-full sm:w-auto self-start"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.kushakarni.catalogueViewDownload}</span>
                </a>
              ) : (
                <div className="bg-blue-grey/60 border border-gold-antique/25 rounded-md px-4 py-3 text-sm text-teal-dark leading-relaxed">
                  {t.kushakarni.catalogueUnavailable}
                </div>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* Kushakarni Social Links */}
      <section className="bg-blue-grey py-12 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl font-semibold text-peacock-deep mb-6">
            {t.kushakarni.socialHeading}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={SITE_CONFIG.social.kushakarniInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-md bg-white border border-gold-antique/35 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-peacock shrink-0" />
              <span>{t.kushakarni.socialLinks.instagram}</span>
            </a>
            <a
              href={SITE_CONFIG.social.kushakarniFacebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-md bg-white border border-gold-antique/35 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
            >
              <FacebookIcon className="w-4 h-4 text-peacock shrink-0" />
              <span>{t.kushakarni.socialLinks.facebook}</span>
            </a>
            <a
              href={SITE_CONFIG.social.kushakarniYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-md bg-white border border-gold-antique/35 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
            >
              <YouTubeIcon className="w-4 h-4 text-peacock shrink-0" />
              <span>{t.kushakarni.socialLinks.youtube}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

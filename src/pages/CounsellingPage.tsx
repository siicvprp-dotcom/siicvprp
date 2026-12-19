import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import { WhatsAppIcon } from '../components/BrandIcons';

interface CounsellingPageProps {
  t: TranslationContent;
}

export function CounsellingPage({ t }: CounsellingPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-peacock-deep text-white border-b-2 border-gold-antique">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-gold-antique uppercase mb-3">
            {SITE_CONFIG.shortName} · {SITE_CONFIG.established}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white">
            {t.counselling.pageTitle}
          </h1>
          <p className="mt-3 text-sm sm:text-base font-bold text-turquoise-soft tracking-wide">
            {t.counselling.subtitle}
          </p>
          <div className="w-16 h-0.5 bg-gold-antique mx-auto my-5" aria-hidden="true" />
          <p className="text-base leading-[1.8] text-white/90 max-w-3xl mx-auto">
            {t.counselling.intro}
          </p>
        </div>
      </section>

      {/* Nine Counselling Service Categories */}
      <section className="bg-ivory py-12 sm:py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-peacock-deep">
              {t.counselling.servicesHeading}
            </h2>
            <div className="w-16 h-0.5 bg-gold-antique mx-auto mt-4" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {t.counselling.services.map((service) => (
              <article
                key={service.number}
                className="bg-white border border-gold-antique/30 rounded-lg p-6 sm:p-7 flex flex-col shadow-[0_2px_10px_rgba(23,63,70,0.03)]"
              >
                <p className="text-xs font-bold tracking-[0.18em] text-gold-muted tabular-nums mb-2.5">
                  {service.number}
                </p>
                <h3 className="font-display text-xl font-semibold text-peacock-deep leading-snug pb-3.5 mb-3.5 border-b border-blue-grey">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[1.75] text-charcoal/90 flex-1">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          {/* Single Primary Contact Button — WhatsApp Only */}
          <div className="mt-12 sm:mt-14 bg-white border border-gold-antique/35 rounded-lg p-7 sm:p-10 text-center max-w-3xl mx-auto">
            <h2 className="font-display text-2xl font-semibold text-peacock-deep mb-3">
              {t.counselling.appointmentHeading}
            </h2>
            <p className="text-[15px] leading-[1.75] text-charcoal/85 mb-7 max-w-2xl mx-auto">
              {t.counselling.appointmentNote}
            </p>
            <a
              href={buildWhatsAppUrl(t.counselling.whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-8 py-3 rounded-md bg-peacock text-white font-bold text-base hover:bg-peacock-deep transition-colors shadow-sm"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>{t.counselling.contactWhatsAppBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

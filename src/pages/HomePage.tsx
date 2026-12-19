import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  HeartHandshake,
  Library,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { PageId, SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from '../components/BrandIcons';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  t: TranslationContent;
}

export function HomePage({ onNavigate, t }: HomePageProps) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-ivory border-b border-gold-antique/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 md:py-20 lg:py-24">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            {/* Original SIICVPRP Institutional Seal */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-white p-2 shadow-[0_8px_28px_rgba(0,79,87,0.12)] ring-1 ring-gold-antique/70 mb-7 overflow-hidden">
              <img
                src={SITE_CONFIG.assets.logo}
                alt="Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication Official Logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Unboxed Institutional Kicker */}
            <p className="text-xs sm:text-sm font-bold tracking-[0.2em] text-gold-muted uppercase mb-3">
              {SITE_CONFIG.shortName}
              <span className="mx-2.5 text-gold-antique" aria-hidden="true">
                ·
              </span>
              {SITE_CONFIG.established}
            </p>

            {/* Full Institutional Name */}
            <h1 className="font-display text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.24] font-semibold text-peacock-deep max-w-[30ch]">
              {SITE_CONFIG.fullName}
            </h1>

            {/* Gold Hairline Ornament */}
            <div className="flex items-center gap-3 my-6 w-48" aria-hidden="true">
              <span className="flex-1 h-px bg-gold-antique/60" />
              <span className="w-2 h-2 rotate-45 border border-gold-antique" />
              <span className="flex-1 h-px bg-gold-antique/60" />
            </div>

            {/* Tagline */}
            <p className="text-sm sm:text-base md:text-lg font-bold tracking-wide text-teal-dark max-w-2xl">
              {t.home.tagline}
            </p>

            {/* Two Primary Hero Actions */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto">
              <a
                href="#classes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('classes');
                }}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-md bg-peacock text-white font-bold text-sm sm:text-base hover:bg-peacock-deep transition-colors shadow-sm whitespace-nowrap"
              >
                <span>{t.home.exploreClasses}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-md bg-white text-peacock-deep border border-peacock font-bold text-sm sm:text-base hover:bg-blue-grey transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{t.home.contactUs}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="bg-white border-b border-gold-antique/20 py-14 sm:py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-peacock-deep">
              {t.home.aboutHeading}
            </h2>
            <div className="w-16 h-0.5 bg-gold-antique mx-auto mt-4 mb-7" aria-hidden="true" />
            <p className="text-base sm:text-[17px] leading-[1.8] text-charcoal/90 text-left sm:text-center">
              {t.home.aboutBody}
            </p>
            <p className="mt-6 text-sm text-grey-muted">
              {t.common.founderLabel}:{' '}
              <span className="font-bold text-teal-dark">{SITE_CONFIG.founder}</span>
              <span className="mx-2 text-gold-antique" aria-hidden="true">
                ·
              </span>
              <span className="font-bold text-teal-dark">{SITE_CONFIG.established}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="bg-blue-grey border-b border-gold-antique/20 py-14 sm:py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            <article className="bg-white border border-gold-antique/30 rounded-lg p-7 sm:p-9 flex flex-col">
              <p className="text-xs font-bold tracking-[0.18em] text-gold-muted uppercase mb-2">
                01
              </p>
              <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-peacock-deep pb-4 border-b border-blue-grey mb-5">
                {t.home.visionHeading}
              </h2>
              <p className="text-[15.5px] leading-[1.8] text-charcoal/90">
                {t.home.visionBody}
              </p>
            </article>

            <article className="bg-white border border-gold-antique/30 rounded-lg p-7 sm:p-9 flex flex-col">
              <p className="text-xs font-bold tracking-[0.18em] text-gold-muted uppercase mb-2">
                02
              </p>
              <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-peacock-deep pb-4 border-b border-blue-grey mb-5">
                {t.home.missionHeading}
              </h2>
              <p className="text-[15.5px] leading-[1.8] text-charcoal/90">
                {t.home.missionBody}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Institutional Initiatives Overview */}
      <section className="bg-white border-b border-gold-antique/20 py-14 sm:py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-peacock-deep">
              {t.home.pillarsHeading}
            </h2>
            <div className="w-16 h-0.5 bg-gold-antique mx-auto mt-4" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            <article className="bg-ivory/50 border border-gold-antique/30 rounded-lg p-7 flex flex-col">
              <BookOpen className="w-6 h-6 text-peacock mb-4" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-teal-dark mb-3">
                {t.home.pillars.classesTitle}
              </h3>
              <p className="text-sm leading-relaxed text-charcoal/85 mb-6 flex-1">
                {t.home.pillars.classesDesc}
              </p>
              <a
                href="#classes"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('classes');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-peacock hover:text-peacock-deep transition-colors"
              >
                <span>{t.home.pillars.classesCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>

            <article className="bg-ivory/50 border border-gold-antique/30 rounded-lg p-7 flex flex-col">
              <HeartHandshake className="w-6 h-6 text-peacock mb-4" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-teal-dark mb-3">
                {t.home.pillars.counsellingTitle}
              </h3>
              <p className="text-sm leading-relaxed text-charcoal/85 mb-6 flex-1">
                {t.home.pillars.counsellingDesc}
              </p>
              <a
                href="#counselling"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('counselling');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-peacock hover:text-peacock-deep transition-colors"
              >
                <span>{t.home.pillars.counsellingCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>

            <article className="bg-ivory/50 border border-gold-antique/30 rounded-lg p-7 flex flex-col">
              <Library className="w-6 h-6 text-peacock mb-4" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-teal-dark mb-3">
                {t.home.pillars.kushakarniTitle}
              </h3>
              <p className="text-sm leading-relaxed text-charcoal/85 mb-6 flex-1">
                {t.home.pillars.kushakarniDesc}
              </p>
              <a
                href="#kushakarni"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('kushakarni');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-peacock hover:text-peacock-deep transition-colors"
              >
                <span>{t.home.pillars.kushakarniCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* Contact Us Section */}
      <section id="contact" className="bg-ivory py-14 sm:py-16 md:py-20 scroll-mt-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-peacock-deep">
              {t.home.contactHeading}
            </h2>
            <div className="w-16 h-0.5 bg-gold-antique mx-auto mt-4 mb-5" aria-hidden="true" />
            <p className="text-base text-charcoal/85 leading-relaxed">
              {t.home.contactIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Official Contact Details */}
            <div className="lg:col-span-7 bg-white border border-gold-antique/30 rounded-lg p-6 sm:p-8 md:p-9">
              <dl className="divide-y divide-blue-grey">
                <div className="pb-4 flex items-start gap-3.5">
                  <User className="w-5 h-5 text-peacock shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-grey-muted">
                      {t.common.founderLabel}
                    </dt>
                    <dd className="text-base font-bold text-teal-dark mt-0.5">
                      {SITE_CONFIG.founder}
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-peacock shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <dt className="text-xs font-bold uppercase tracking-wider text-grey-muted">
                      {t.common.emailLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-base font-bold text-peacock-deep hover:text-peacock underline decoration-gold-antique/50 underline-offset-4 break-all"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-peacock shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-grey-muted">
                      {t.common.phoneLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={SITE_CONFIG.phoneHref}
                        className="text-base font-bold text-peacock-deep hover:text-peacock tabular-nums"
                      >
                        {SITE_CONFIG.phone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-3.5">
                  <WhatsAppIcon className="w-5 h-5 text-peacock shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-grey-muted">
                      {t.common.whatsappLabel}
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={buildWhatsAppUrl(t.common.whatsappGeneralMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-base font-bold text-peacock-deep hover:text-peacock tabular-nums"
                      >
                        {SITE_CONFIG.whatsappDisplay}{' '}
                        <span className="text-sm font-normal text-grey-muted">
                          ({SITE_CONFIG.whatsappIntl})
                        </span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="pt-4 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-peacock shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-grey-muted">
                      {t.common.addressLabel}
                    </dt>
                    <dd className="text-base text-charcoal leading-relaxed mt-0.5">
                      {t.home.addressValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* General Enquiry & Social Channels */}
            <div className="lg:col-span-5 bg-white border border-gold-antique/30 rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-7">
              <div>
                <h3 className="font-display text-xl font-semibold text-peacock-deep mb-3">
                  {t.home.generalEnquiryBtn}
                </h3>
                <a
                  href={SITE_CONFIG.forms.generalEnquiry}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full min-h-[46px] px-5 py-3 rounded-md bg-peacock text-white font-bold text-sm hover:bg-peacock-deep transition-colors"
                >
                  <span>{t.home.generalEnquiryBtn}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <p className="mt-2.5 text-xs leading-relaxed text-grey-muted">
                  {t.home.externalFormNote}
                </p>
              </div>

              <div className="pt-6 border-t border-blue-grey">
                <h3 className="font-display text-lg font-semibold text-peacock-deep mb-4">
                  {t.home.socialHeading}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={SITE_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border border-blue-grey bg-ivory/45 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-peacock shrink-0" />
                    <span className="truncate">{t.home.socialLinks.officialInstagram}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border border-blue-grey bg-ivory/45 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4 text-peacock shrink-0" />
                    <span className="truncate">{t.home.socialLinks.officialFacebook}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.social.founderFacebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border border-blue-grey bg-ivory/45 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
                  >
                    <FacebookIcon className="w-4 h-4 text-peacock shrink-0" />
                    <span className="truncate">{t.home.socialLinks.founderFacebook}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.social.kushakarniYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border border-blue-grey bg-ivory/45 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
                  >
                    <YouTubeIcon className="w-4 h-4 text-peacock shrink-0" />
                    <span className="truncate">{t.home.socialLinks.kushakarniYoutube}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border border-blue-grey bg-ivory/45 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
                  >
                    <Mail className="w-4 h-4 text-peacock shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.home.socialLinks.email}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(t.common.whatsappGeneralMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 rounded-md border border-blue-grey bg-ivory/45 text-sm font-bold text-teal-dark hover:border-peacock hover:text-peacock transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-peacock shrink-0" />
                    <span className="truncate">{t.home.socialLinks.whatsapp}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

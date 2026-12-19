import { Mail, Phone, MapPin } from 'lucide-react';
import { PageId, SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import { FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from './BrandIcons';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  t: TranslationContent;
}

export function Footer({ onNavigate, t }: FooterProps) {
  const navItems: Array<{ id: PageId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'classes', label: t.nav.classes },
    { id: 'counselling', label: t.nav.counselling },
    { id: 'kushakarni', label: t.nav.kushakarni },
  ];

  return (
    <footer className="bg-teal-dark text-white/90 border-t-2 border-gold-antique mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Institutional Identity */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-14 h-14 rounded-full bg-white p-1 shrink-0 ring-1 ring-gold-antique/70 overflow-hidden">
                <img
                  src={SITE_CONFIG.assets.logo}
                  alt="SIICVPRP Official Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display text-xl font-bold text-white tracking-wide">
                  {SITE_CONFIG.shortName}
                </p>
                <p className="text-xs font-bold tracking-widest text-gold-antique mt-0.5">
                  {SITE_CONFIG.established}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/85 max-w-md">
              {SITE_CONFIG.fullName}
            </p>
            <p className="text-xs text-white/75">
              {t.common.founderLabel}:{' '}
              <span className="font-bold text-white">{SITE_CONFIG.founder}</span>
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-gold-antique pb-2 border-b border-white/15 mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="text-white/85 hover:text-gold-antique transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-gold-antique pb-2 border-b border-white/15 mb-4">
              {t.footer.contactHeading}
            </h3>
            <ul className="space-y-3 text-sm text-white/85">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-turquoise-soft shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-gold-antique transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-turquoise-soft shrink-0" aria-hidden="true" />
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-gold-antique transition-colors tabular-nums"
                >
                  {SITE_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="w-4 h-4 text-turquoise-soft shrink-0" />
                <a
                  href={buildWhatsAppUrl(t.common.whatsappGeneralMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-antique transition-colors tabular-nums"
                >
                  {SITE_CONFIG.whatsappIntl}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-turquoise-soft shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{t.footer.addressValue}</span>
              </li>
            </ul>
          </div>

          {/* Social Channels */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-gold-antique pb-2 border-b border-white/15 mb-4">
              {t.footer.connectHeading}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 hover:text-gold-antique transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-turquoise-soft" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 hover:text-gold-antique transition-colors"
                >
                  <FacebookIcon className="w-4 h-4 text-turquoise-soft" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.social.kushakarniYoutube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 hover:text-gold-antique transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4 text-turquoise-soft" />
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(t.common.whatsappGeneralMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-white/85 hover:text-gold-antique transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-turquoise-soft" />
                  <span>WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75 text-center sm:text-left">
          <p>{t.footer.copyright}</p>
          <p>
            {SITE_CONFIG.shortName} · {SITE_CONFIG.established}
          </p>
        </div>
      </div>
    </footer>
  );
}

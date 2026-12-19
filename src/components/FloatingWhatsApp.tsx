import { buildWhatsAppUrl } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import { WhatsAppIcon } from './BrandIcons';

interface FloatingWhatsAppProps {
  t: TranslationContent;
  message?: string;
}

export function FloatingWhatsApp({ t, message }: FloatingWhatsAppProps) {
  const href = buildWhatsAppUrl(message || t.common.whatsappGeneralMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.common.whatsappFloatLabel}
      title={t.common.whatsappFloatLabel}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-peacock text-white shadow-[0_6px_20px_rgba(0,79,87,0.32)] ring-2 ring-white/90 hover:bg-peacock-deep hover:scale-105 transition-all duration-200"
    >
      <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
    </a>
  );
}

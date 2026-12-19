export type Language = 'en' | 'bn' | 'hi';
export type PageId = 'home' | 'classes' | 'counselling' | 'kushakarni';

export const SITE_CONFIG = {
  fullName:
    'Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication',
  shortName: 'SIICVPRP',
  established: 'Since 2020',
  founder: 'Wrick Shakya',
  email: 'siicvprp@gmail.com',
  phone: '033-2669-1048',
  phoneHref: 'tel:03326691048',
  whatsappDisplay: '8961426974',
  whatsappIntl: '+91 8961426974',
  whatsappDigits: '918961426974',
  address:
    'Jhorehat Rajbanshi Para, Jhorehat, Andul, Howrah – 711302, West Bengal, India.',

  assets: {
    logo: './assets/images/siicvprp-logo.png',
    kushakarniLogo: './assets/images/kushakarni/kushakarni-logo.jpeg',
    kushakarniLogoSquare: './assets/images/kushakarni/kushakarni-logo-square.jpeg',
    cataloguePdf: './assets/documents/SIICVPRP-Kushakarni-Catalogue.pdf',
  },

  forms: {
    generalEnquiry:
      'https://docs.google.com/forms/d/e/1FAIpQLSey6B8u41oSjEnJbWDZlz89YPqsST_U28D2CwBlbUSHisZDLA/viewform?usp=header',
    courseRegistration:
      'https://docs.google.com/forms/d/e/1FAIpQLSe9nNKH5-J_OU0Q16CvsQP3mqNaTIjBgwCvBVK9XN6eHorkRw/viewform?usp=publish-editor',
  },

  // Set to a public Google Docs/Drive viewer URL once provided.
  // Keep empty to display a professional temporary notice instead of a broken link.
  bookListUrl: '',

  social: {
    instagram: 'https://www.instagram.com/siicvprp.official/',
    facebook: 'https://www.facebook.com/share/p/1CsraDhPf1/',
    founderFacebook: 'https://www.facebook.com/share/p/1AC3CMcshS/',
    kushakarniInstagram: 'https://www.instagram.com/kushakarni/',
    kushakarniFacebook: 'https://www.facebook.com/share/p/1H5N6JhwTt/',
    kushakarniYoutube: 'https://www.youtube.com/@Kushakarni',
  },

  writingSubmissionMailto:
    'mailto:siicvprp@gmail.com?subject=Writing%20Submission%20for%20Kushakarni',
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.whatsappDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

import { Language } from '../config/siteConfig';
import { CourseCategory } from './coursesData';

export interface TranslationContent {
  meta: {
    titles: {
      home: string;
      classes: string;
      counselling: string;
      kushakarni: string;
    };
  };
  nav: {
    home: string;
    classes: string;
    counselling: string;
    kushakarni: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  common: {
    whatsappFloatLabel: string;
    whatsappGeneralMessage: string;
    externalNotice: string;
    closePreview: string;
    viewFullPoster: string;
    founderLabel: string;
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    addressLabel: string;
  };
  home: {
    tagline: string;
    exploreClasses: string;
    contactUs: string;
    aboutHeading: string;
    aboutBody: string;
    visionHeading: string;
    visionBody: string;
    missionHeading: string;
    missionBody: string;
    pillarsHeading: string;
    pillars: {
      classesTitle: string;
      classesDesc: string;
      classesCta: string;
      counsellingTitle: string;
      counsellingDesc: string;
      counsellingCta: string;
      kushakarniTitle: string;
      kushakarniDesc: string;
      kushakarniCta: string;
    };
    contactHeading: string;
    contactIntro: string;
    generalEnquiryBtn: string;
    socialHeading: string;
    socialLinks: {
      officialInstagram: string;
      officialFacebook: string;
      founderFacebook: string;
      kushakarniYoutube: string;
      email: string;
      whatsapp: string;
    };
    addressValue: string;
    externalFormNote: string;
  };
  classes: {
    pageTitle: string;
    intro: string;
    filterAll: string;
    categories: Record<Exclude<CourseCategory, 'all'>, string>;
    showingCount: (count: number, total: number) => string;
    applyRegister: string;
    enquireWhatsApp: string;
    whatsAppMessage: (courseTitle: string) => string;
    registrationNote: string;
    posterZoomHint: string;
  };
  counselling: {
    pageTitle: string;
    subtitle: string;
    intro: string;
    servicesHeading: string;
    services: Array<{
      number: string;
      title: string;
      description: string;
    }>;
    appointmentHeading: string;
    appointmentNote: string;
    contactWhatsAppBtn: string;
    whatsAppMessage: string;
  };
  kushakarni: {
    pageTitle: string;
    subtitle: string;
    intro: string;
    publicationsHeading: string;
    publications: Array<{
      name: string;
      frequency: string;
      description: string;
      editionLabel: string;
    }>;
    submitHeading: string;
    submitBody: string;
    submitBtn: string;
    orderHeading: string;
    orderBody: string;
    orderWhatsAppBtn: string;
    orderWhatsAppMessage: string;
    enquireWhatsAppBtn: string;
    enquireWhatsAppMessage: string;
    orderFormNoticeTitle: string;
    orderFormNoticeBody: string;
    bookListHeading: string;
    bookListBody: string;
    bookListBtn: string;
    bookListUnavailable: string;
    catalogueHeading: string;
    catalogueBody: string;
    catalogueUnavailable: string;
    catalogueViewDownload: string;
    socialHeading: string;
    socialLinks: {
      instagram: string;
      facebook: string;
      youtube: string;
    };
  };
  footer: {
    quickLinks: string;
    contactHeading: string;
    connectHeading: string;
    copyright: string;
    addressValue: string;
  };
}

/**
 * Central multilingual translation dictionary for English (default), Bengali, and Hindi.
 * Per institutional guidelines, the following official names remain strictly in their
 * original English spelling across all three languages:
 *   - Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication
 *   - SIICVPRP
 *   - Wrick Shakya
 *   - Hasi Khusi
 *   - Kushakarni
 *   - SIICVPRP Quarterly
 *   - Since 2020
 */
export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    meta: {
      titles: {
        home: 'SIICVPRP — Official Institutional Website | Since 2020',
        classes: 'Our Classes & Educational Programmes | SIICVPRP',
        counselling: 'Counselling Services | SIICVPRP',
        kushakarni: 'Kushakarni — Literary & Publication Initiative | SIICVPRP',
      },
    },
    nav: {
      home: 'Home',
      classes: 'Our Classes',
      counselling: 'Counselling Services',
      kushakarni: 'Kushakarni',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    common: {
      whatsappFloatLabel: 'Chat with SIICVPRP on WhatsApp',
      whatsappGeneralMessage:
        'Hello SIICVPRP, I would like to make a general enquiry. Please share further information.',
      externalNotice:
        'Note: External Google Forms and documents remain in their original language and do not automatically switch with the website language.',
      closePreview: 'Close poster preview',
      viewFullPoster: 'View full poster',
      founderLabel: 'Founder',
      emailLabel: 'Official Email',
      phoneLabel: 'Contact Number',
      whatsappLabel: 'WhatsApp Number',
      addressLabel: 'Address',
    },
    home: {
      tagline: 'Education • Psychology • Research • Culture • Publication',
      exploreClasses: 'Explore Our Classes',
      contactUs: 'Contact Us',
      aboutHeading: 'About Us',
      aboutBody:
        'Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication (SIICVPRP), established in 2020, is an institution dedicated to education, psychology, integral consciousness, cultural development, research and publication. The institution aims to create an integrated platform where academic learning, psychological understanding, cultural activities and intellectual exploration can develop together. Through its educational programmes, counselling initiatives, cultural activities and publication projects, SIICVPRP seeks to encourage knowledge, creativity, awareness and holistic human development.',
      visionHeading: 'Vision',
      visionBody:
        'To develop an integrated platform for education, psychological understanding, cultural enrichment and research, encouraging individuals to explore knowledge, develop awareness and contribute meaningfully to society.',
      missionHeading: 'Mission',
      missionBody:
        'To promote accessible education, psychological well-being, cultural appreciation and academic research through meaningful educational programmes, counselling services, creative activities and publications. We aim to nurture curiosity, critical thinking, human values and integral development.',
      pillarsHeading: 'Institutional Initiatives',
      pillars: {
        classesTitle: 'Our Classes & Programmes',
        classesDesc:
          'Structured academic classes, certificate courses, photography training, cultural sessions and community Adda programmes.',
        classesCta: 'Explore Our Classes',
        counsellingTitle: 'Counselling Services',
        counsellingDesc:
          'Supportive, respectful counselling guidance for individuals, students, families and older adults across nine categories.',
        counsellingCta: 'View Counselling Services',
        kushakarniTitle: 'Kushakarni Publications',
        kushakarniDesc:
          'Our literary and publication initiative featuring Hasi Khusi, Kushakarni and SIICVPRP Quarterly.',
        kushakarniCta: 'Visit Kushakarni',
      },
      contactHeading: 'Contact Us',
      contactIntro:
        'Reach out to SIICVPRP for general enquiries, academic classes, counselling arrangements or publication information.',
      generalEnquiryBtn: 'General Enquiry Form',
      socialHeading: 'Connect With Us',
      socialLinks: {
        officialInstagram: 'Official Instagram',
        officialFacebook: 'Official Facebook',
        founderFacebook: "Founder's Facebook",
        kushakarniYoutube: 'Kushakarni YouTube',
        email: 'Email Us',
        whatsapp: 'WhatsApp',
      },
      addressValue:
        'Jhorehat Rajbanshi Para, Jhorehat, Andul, Howrah – 711302, West Bengal, India.',
      externalFormNote:
        'The general enquiry form opens in Google Forms in a new tab. External forms do not change language automatically.',
    },
    classes: {
      pageTitle: 'OUR CLASSES & EDUCATIONAL PROGRAMMES',
      intro:
        'SIICVPRP offers educational and skill-development opportunities through structured classes, specialised courses and learning programmes. Our objective is to encourage academic excellence, practical knowledge, creativity and continuous learning.',
      filterAll: 'All Programmes',
      categories: {
        academic: 'Academic Classes',
        'mental-health': 'Certificate & Mental Health',
        photography: 'Photography Courses',
        cultural: 'Cultural Classes',
        adda: 'Adda Programmes',
      },
      showingCount: (count, total) =>
        `Showing ${count} of ${total} programmes`,
      applyRegister: 'Apply / Register',
      enquireWhatsApp: 'Enquire on WhatsApp',
      whatsAppMessage: (courseTitle) =>
        `Hello SIICVPRP, I would like to enquire about the course "${courseTitle}" displayed on your website. Please provide further information.`,
      registrationNote:
        'Clicking "Apply / Register" opens our Google Form registration page in a new tab. External Google Forms do not automatically switch language.',
      posterZoomHint: 'Click poster to view full size',
    },
    counselling: {
      pageTitle: 'COUNSELLING SERVICES',
      subtitle: 'Understanding Minds • Supporting Individuals • Encouraging Well-being',
      intro:
        'SIICVPRP provides counselling-oriented support with the objective of promoting psychological understanding, personal development, educational adjustment and emotional well-being. Our counselling services aim to provide individuals with a supportive and respectful environment where they can discuss their concerns, explore possible solutions and work towards greater self-understanding and personal growth.',
      servicesHeading: 'Counselling Categories',
      services: [
        {
          number: '01',
          title: 'Individual Psychological Counselling',
          description:
            'Support for self-understanding, personal development and everyday psychological or emotional concerns.',
        },
        {
          number: '02',
          title: 'Educational Counselling',
          description:
            'Support related to academic adjustment, learning difficulties, educational planning and student development.',
        },
        {
          number: '03',
          title: 'Career Guidance',
          description:
            'Guidance related to educational opportunities, career interests, professional goals and career decisions.',
        },
        {
          number: '04',
          title: 'Family Counselling',
          description:
            'Support related to family concerns, communication and interpersonal relationships.',
        },
        {
          number: '05',
          title: 'Online Counselling',
          description:
            'Counselling arrangements through online communication.',
        },
        {
          number: '06',
          title: 'Offline Counselling',
          description:
            'In-person counselling by prior appointment and institutional arrangements.',
        },
        {
          number: '07',
          title: 'Student Behavioural Guidance',
          description:
            'Guidance related to student adjustment, behavioural concerns, learning habits and educational development.',
        },
        {
          number: '08',
          title: 'Geriatric Counselling',
          description:
            'Psychological and emotional well-being support for older adults, including adjustment and quality-of-life concerns.',
        },
        {
          number: '09',
          title: 'Other Counselling Support',
          description:
            'Enquiries about other available counselling-related support.',
        },
      ],
      appointmentHeading: 'Enquiries & Appointments',
      appointmentNote:
        'For information about available counselling services and appointment arrangements, please contact SIICVPRP directly on WhatsApp. Counselling is offered as supportive guidance and does not replace emergency medical care.',
      contactWhatsAppBtn: 'Contact Us on WhatsApp',
      whatsAppMessage:
        'Hello SIICVPRP, I would like to enquire about your counselling services. Please provide information regarding the available services and appointment arrangements.',
    },
    kushakarni: {
      pageTitle: 'KUSHAKARNI',
      subtitle: 'Literature • Creativity • Knowledge • Expression',
      intro:
        'Kushakarni is a literary and publication initiative associated with SIICVPRP, providing a platform for creative expression, intellectual exploration, literary contributions and the sharing of knowledge. Through its publications, Kushakarni seeks to encourage writers, readers, thinkers and creative individuals to participate in literary and intellectual activities. We welcome meaningful contributions, original writing and creative expressions from interested contributors.',
      publicationsHeading: 'Our Publications',
      publications: [
        {
          name: 'Hasi Khusi',
          frequency: 'Monthly Magazine',
          description:
            'Our monthly publication offering space for regular literary reading, creative expression and engaging writing.',
          editionLabel: 'Monthly Edition',
        },
        {
          name: 'Kushakarni',
          frequency: 'Annual Publication',
          description:
            'Our annual literary volume celebrating original prose, poetry, reflection and intellectual contribution.',
          editionLabel: 'Annual Edition',
        },
        {
          name: 'SIICVPRP Quarterly',
          frequency: 'Quarterly Publication',
          description:
            'Our quarterly scholarly and cultural publication sharing research-oriented perspectives and thoughtful writing.',
          editionLabel: 'Quarterly Edition',
        },
      ],
      submitHeading: 'Submit Your Writing',
      submitBody:
        'Interested writers and contributors are warmly invited to submit their original writing to Kushakarni via our official institutional email address.',
      submitBtn: 'Submit Your Writing Through Email',
      orderHeading: 'Order & Publication Enquiries',
      orderBody:
        'To order copies of our magazines or publications, or to enquire about available editions and books, please reach out directly through WhatsApp.',
      orderWhatsAppBtn: 'Order Magazine / Publication',
      orderWhatsAppMessage:
        'Hello Kushakarni, I would like to order your magazine or publication. Please share the available editions and ordering information.',
      enquireWhatsAppBtn: 'Enquire About Publications',
      enquireWhatsAppMessage:
        'Hello Kushakarni, I would like to enquire about your magazines, books and publications.',
      orderFormNoticeTitle: 'Online Order Form Notice',
      orderFormNoticeBody:
        'The public online publication order form is currently unavailable. Please use the WhatsApp buttons above to place an order or request publication details.',
      bookListHeading: 'Book List',
      bookListBody:
        'Browse our public book list to learn about available publications associated with Kushakarni.',
      bookListBtn: 'View Book List',
      bookListUnavailable:
        'The public book list document link will be published here shortly. In the meantime, please contact Kushakarni via WhatsApp or email to request the current list.',
      catalogueHeading: 'Publication Catalogue',
      catalogueBody:
        'Access the official SIICVPRP – Kushakarni publication catalogue PDF when released.',
      catalogueUnavailable: 'Our publication catalogue will be available shortly.',
      catalogueViewDownload: 'View / Download Catalogue',
      socialHeading: 'Follow Kushakarni',
      socialLinks: {
        instagram: 'Kushakarni Instagram',
        facebook: 'Kushakarni Facebook',
        youtube: 'Kushakarni YouTube',
      },
    },
    footer: {
      quickLinks: 'Quick Links',
      contactHeading: 'Contact Details',
      connectHeading: 'Social & Channels',
      copyright: '© 2026 SIICVPRP. All Rights Reserved.',
      addressValue:
        'Jhorehat Rajbanshi Para, Jhorehat, Andul, Howrah – 711302, West Bengal, India.',
    },
  },

  bn: {
    meta: {
      titles: {
        home: 'SIICVPRP — প্রাতিষ্ঠানিক ওয়েবসাইট | Since 2020',
        classes: 'আমাদের ক্লাস ও শিক্ষা কর্মসূচি | SIICVPRP',
        counselling: 'কাউন্সেলিং পরিষেবা | SIICVPRP',
        kushakarni: 'Kushakarni — সাহিত্য ও প্রকাশনা উদ্যোগ | SIICVPRP',
      },
    },
    nav: {
      home: 'হোম',
      classes: 'আমাদের ক্লাস',
      counselling: 'কাউন্সেলিং পরিষেবা',
      kushakarni: 'Kushakarni',
      menuOpen: 'নেভিগেশন মেনু খুলুন',
      menuClose: 'নেভিগেশন মেনু বন্ধ করুন',
      languageLabel: 'ভাষা নির্বাচন করুন',
    },
    common: {
      whatsappFloatLabel: 'WhatsApp-এ SIICVPRP-র সাথে যোগাযোগ করুন',
      whatsappGeneralMessage:
        'নমস্কার SIICVPRP, আমি সাধারণ তথ্য জানতে আগ্রহী। অনুগ্রহ করে বিস্তারিত জানাবেন।',
      externalNotice:
        'দ্রষ্টব্য: বাহ্যিক Google Form এবং নথিপত্রগুলি তাদের মূল ভাষায় থাকে; ওয়েবসাইটের ভাষা পরিবর্তনের সাথে স্বয়ংক্রিয়ভাবে পরিবর্তিত হয় না।',
      closePreview: 'পোস্টার প্রিভিউ বন্ধ করুন',
      viewFullPoster: 'সম্পূর্ণ পোস্টার দেখুন',
      founderLabel: 'প্রতিষ্ঠাতা',
      emailLabel: 'প্রাতিষ্ঠানিক ইমেল',
      phoneLabel: 'যোগাযোগ নম্বর',
      whatsappLabel: 'WhatsApp নম্বর',
      addressLabel: 'ঠিকানা',
    },
    home: {
      tagline: 'শিক্ষা • মনোবিজ্ঞান • গবেষণা • সংস্কৃতি • প্রকাশনা',
      exploreClasses: 'আমাদের ক্লাস দেখুন',
      contactUs: 'যোগাযোগ করুন',
      aboutHeading: 'আমাদের সম্পর্কে',
      aboutBody:
        'Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication (SIICVPRP), Since 2020, শিক্ষা, মনোবিজ্ঞান, অখণ্ড চেতনা, সাংস্কৃতিক বিকাশ, গবেষণা এবং প্রকাশনার উদ্দেশ্যে নিবেদিত একটি প্রতিষ্ঠান। প্রতিষ্ঠানটির লক্ষ্য এমন একটি সমন্বিত মঞ্চ গড়ে তোলা, যেখানে একাডেমিক শিক্ষা, মনস্তাত্ত্বিক বোধগম্যতা, সাংস্কৃতিক কর্মকাণ্ড এবং বৌদ্ধিক অনুসন্ধান একত্রে বিকশিত হতে পারে। শিক্ষা কর্মসূচি, কাউন্সেলিং উদ্যোগ, সাংস্কৃতিক কার্যক্রম ও প্রকাশনা প্রকল্পের মাধ্যমে SIICVPRP জ্ঞান, সৃজনশীলতা, সচেতনতা এবং সামগ্রিক মানববিকাশকে উৎসাহিত করে।',
      visionHeading: 'দৃষ্টিভঙ্গি (Vision)',
      visionBody:
        'শিক্ষা, মনস্তাত্ত্বিক বোধগম্যতা, সাংস্কৃতিক সমৃদ্ধি এবং গবেষণার একটি সমন্বিত মঞ্চ গড়ে তোলা, যা ব্যক্তিদের জ্ঞান অন্বেষণ, সচেতনতা বৃদ্ধি এবং সমাজে অর্থবহ অবদান রাখতে উৎসাহিত করে।',
      missionHeading: 'লক্ষ্য (Mission)',
      missionBody:
        'অর্থবহ শিক্ষা কর্মসূচি, কাউন্সেলিং পরিষেবা, সৃজনশীল কার্যক্রম এবং প্রকাশনার মাধ্যমে সহজলভ্য শিক্ষা, মানসিক কল্যাণ, সাংস্কৃতিক চর্চা ও একাডেমিক গবেষণাকে এগিয়ে নিয়ে যাওয়া। আমাদের লক্ষ্য কৌতূহল, যুক্তিবাদী চিন্তা, মানবিক মূল্যবোধ এবং অখণ্ড বিকাশের লালন করা।',
      pillarsHeading: 'প্রাতিষ্ঠানিক উদ্যোগসমূহ',
      pillars: {
        classesTitle: 'আমাদের ক্লাস ও কর্মসূচি',
        classesDesc:
          'সুসংগঠিত একাডেমিক ক্লাস, সার্টিফিকেট কোর্স, ফটোগ্রাফি প্রশিক্ষণ, সাংস্কৃতিক চর্চা এবং সাপ্তাহিক আড্ডা কর্মসূচি।',
        classesCta: 'আমাদের ক্লাস দেখুন',
        counsellingTitle: 'কাউন্সেলিং পরিষেবা',
        counsellingDesc:
          'ব্যক্তি, শিক্ষার্থী, পরিবার ও প্রবীণ নাগরিকদের জন্য নয়টি বিভাগে সহায়ক ও সম্মানজনক কাউন্সেলিং নির্দেশনা।',
        counsellingCta: 'কাউন্সেলিং পরিষেবা দেখুন',
        kushakarniTitle: 'Kushakarni প্রকাশনা',
        kushakarniDesc:
          'আমাদের সাহিত্য ও প্রকাশনা উদ্যোগ — Hasi Khusi, Kushakarni এবং SIICVPRP Quarterly।',
        kushakarniCta: 'Kushakarni পাতায় যান',
      },
      contactHeading: 'যোগাযোগ করুন',
      contactIntro:
        'সাধারণ অনুসন্ধান, শিক্ষা কর্মসূচি, কাউন্সেলিং ব্যবস্থা অথবা প্রকাশনা সংক্রান্ত তথ্যের জন্য SIICVPRP-র সাথে যোগাযোগ করুন।',
      generalEnquiryBtn: 'সাধারণ অনুসন্ধান ফর্ম',
      socialHeading: 'আমাদের সাথে যুক্ত থাকুন',
      socialLinks: {
        officialInstagram: 'অফিসিয়াল Instagram',
        officialFacebook: 'অফিসিয়াল Facebook',
        founderFacebook: 'প্রতিষ্ঠাতার Facebook',
        kushakarniYoutube: 'Kushakarni YouTube',
        email: 'ইমেল করুন',
        whatsapp: 'WhatsApp',
      },
      addressValue:
        'ঝোড়হাট রাজবংশী পাড়া, ঝোড়হাট, আন্দুল, হাওড়া – ৭১১৩০২, পশ্চিমবঙ্গ, ভারত।',
      externalFormNote:
        'সাধারণ অনুসন্ধান ফর্মটি নতুন ট্যাবে Google Form-এ খোলে। বাহ্যিক ফর্মের ভাষা স্বয়ংক্রিয়ভাবে পরিবর্তিত হয় না।',
    },
    classes: {
      pageTitle: 'আমাদের ক্লাস ও শিক্ষা কর্মসূচি',
      intro:
        'SIICVPRP সুসংগঠিত ক্লাস, বিশেষায়িত কোর্স এবং শিক্ষামূলক কর্মসূচির মাধ্যমে শিক্ষা ও দক্ষতা বিকাশের সুযোগ প্রদান করে। আমাদের উদ্দেশ্য একাডেমিক উৎকর্ষ, ব্যবহারিক জ্ঞান, সৃজনশীলতা এবং নিরবচ্ছিন্ন শিক্ষাকে উৎসাহিত করা।',
      filterAll: 'সকল কর্মসূচি',
      categories: {
        academic: 'একাডেমিক ক্লাস',
        'mental-health': 'সার্টিফিকেট ও মানসিক স্বাস্থ্য',
        photography: 'ফটোগ্রাফি কোর্স',
        cultural: 'সাংস্কৃতিক ক্লাস',
        adda: 'আড্ডা কর্মসূচি',
      },
      showingCount: (count, total) =>
        `মোট ${total}টি কর্মসূচির মধ্যে ${count}টি দেখানো হচ্ছে`,
      applyRegister: 'আবেদন / নিবন্ধন করুন',
      enquireWhatsApp: 'WhatsApp-এ জানুন',
      whatsAppMessage: (courseTitle) =>
        `নমস্কার SIICVPRP, আমি আপনাদের ওয়েবসাইটে প্রদর্শিত "${courseTitle}" কোর্সটি সম্পর্কে জানতে আগ্রহী। অনুগ্রহ করে বিস্তারিত তথ্য জানাবেন।`,
      registrationNote:
        '"আবেদন / নিবন্ধন করুন" বাটনে ক্লিক করলে নতুন ট্যাবে Google Form খুলবে। বাহ্যিক Google Form-এর ভাষা স্বয়ংক্রিয়ভাবে পরিবর্তিত হয় না।',
      posterZoomHint: 'সম্পূর্ণ আকারে দেখতে পোস্টারে ক্লিক করুন',
    },
    counselling: {
      pageTitle: 'কাউন্সেলিং পরিষেবা',
      subtitle: 'মনকে বোঝা • ব্যক্তিকে সহায়তা • কল্যাণকে উৎসাহিত করা',
      intro:
        'SIICVPRP মনস্তাত্ত্বিক বোধগম্যতা, ব্যক্তিগত বিকাশ, শিক্ষাগত সামঞ্জস্য এবং আবেগগত কল্যাণ বৃদ্ধির লক্ষ্যে কাউন্সেলিং-ভিত্তিক সহায়তা প্রদান করে। আমাদের কাউন্সেলিং পরিষেবার উদ্দেশ্য ব্যক্তিদের জন্য এমন একটি সহায়ক ও সম্মানজনক পরিবেশ গড়ে তোলা, যেখানে তাঁরা তাঁদের সমস্যা নিয়ে আলোচনা করতে পারেন, সম্ভাব্য সমাধান খুঁজতে পারেন এবং আত্ম-উপলব্ধি ও ব্যক্তিগত উন্নতির পথে অগ্রসর হতে পারেন।',
      servicesHeading: 'কাউন্সেলিং বিভাগসমূহ',
      services: [
        {
          number: '01',
          title: 'ব্যক্তিগত মনস্তাত্ত্বিক কাউন্সেলিং',
          description:
            'আত্ম-উপলব্ধি, ব্যক্তিগত বিকাশ এবং দৈনন্দিন মনস্তাত্ত্বিক বা আবেগগত সমস্যার ক্ষেত্রে সহায়তা।',
        },
        {
          number: '02',
          title: 'শিক্ষাগত কাউন্সেলিং',
          description:
            'একাডেমিক সামঞ্জস্য, শেখার অসুবিধা, শিক্ষা পরিকল্পনা এবং শিক্ষার্থীর বিকাশ সংক্রান্ত সহায়তা।',
        },
        {
          number: '03',
          title: 'ক্যারিয়ার গাইডেন্স',
          description:
            'শিক্ষার সুযোগ, পেশাগত আগ্রহ, লক্ষ্য নির্ধারণ এবং ক্যারিয়ার সংক্রান্ত সিদ্ধান্তে নির্দেশনা।',
        },
        {
          number: '04',
          title: 'পারিবারিক কাউন্সেলিং',
          description:
            'পারিবারিক বিষয়, পারস্পরিক যোগাযোগ এবং আন্তঃব্যক্তিক সম্পর্ক সংক্রান্ত সহায়তা।',
        },
        {
          number: '05',
          title: 'অনলাইন কাউন্সেলিং',
          description:
            'অনলাইন যোগাযোগের মাধ্যমে কাউন্সেলিং ব্যবস্থা।',
        },
        {
          number: '06',
          title: 'অফলাইন কাউন্সেলিং',
          description:
            'পূর্ব নির্ধারিত অ্যাপয়েন্টমেন্ট এবং প্রাতিষ্ঠানিক ব্যবস্থায় সরাসরি উপস্থিত হয়ে কাউন্সেলিং।',
        },
        {
          number: '07',
          title: 'শিক্ষার্থীর আচরণগত নির্দেশনা',
          description:
            'শিক্ষার্থীর সামঞ্জস্য, আচরণগত বিষয়, অধ্যয়নের অভ্যাস এবং শিক্ষাগত বিকাশ সংক্রান্ত নির্দেশনা।',
        },
        {
          number: '08',
          title: 'প্রবীণদের কাউন্সেলিং',
          description:
            'প্রবীণ নাগরিকদের মানসিক ও আবেগগত কল্যাণ, খাপ খাওয়ানো এবং জীবনযাত্রার মান সংক্রান্ত সহায়তা।',
        },
        {
          number: '09',
          title: 'অন্যান্য কাউন্সেলিং সহায়তা',
          description:
            'অন্যান্য উপলব্ধ কাউন্সেলিং-সংক্রান্ত সহায়তা সম্পর্কে অনুসন্ধান।',
        },
      ],
      appointmentHeading: 'অনুসন্ধান ও অ্যাপয়েন্টমেন্ট',
      appointmentNote:
        'উপলব্ধ কাউন্সেলিং পরিষেবা এবং অ্যাপয়েন্টমেন্টের ব্যবস্থা সম্পর্কে জানতে অনুগ্রহ করে সরাসরি WhatsApp-এ SIICVPRP-র সাথে যোগাযোগ করুন। এই পরিষেবা সহায়ক নির্দেশনার জন্য প্রদত্ত; জরুরি চিকিৎসা পরিষেবার বিকল্প নয়।',
      contactWhatsAppBtn: 'WhatsApp-এ যোগাযোগ করুন',
      whatsAppMessage:
        'নমস্কার SIICVPRP, আমি আপনাদের কাউন্সেলিং পরিষেবা সম্পর্কে জানতে আগ্রহী। পরিষেবাগুলি এবং অ্যাপয়েন্টমেন্টের ব্যবস্থা সম্পর্কে বিস্তারিত জানাবেন।',
    },
    kushakarni: {
      pageTitle: 'KUSHAKARNI',
      subtitle: 'সাহিত্য • সৃজনশীলতা • জ্ঞান • প্রকাশ',
      intro:
        'Kushakarni হলো SIICVPRP-র সাথে যুক্ত একটি সাহিত্য ও প্রকাশনা উদ্যোগ, যা সৃজনশীল প্রকাশ, বৌদ্ধিক অনুসন্ধান, সাহিত্যচর্চা এবং জ্ঞান বিনিময়ের একটি মঞ্চ প্রদান করে। এর প্রকাশনাগুলির মাধ্যমে Kushakarni লেখক, পাঠক, চিন্তাবিদ ও সৃজনশীল ব্যক্তিদের সাহিত্যিক ও বৌদ্ধিক কর্মকাণ্ডে অংশ নিতে উৎসাহিত করে। আমরা আগ্রহী লেখকদের কাছ থেকে অর্থবহ অবদান, মৌলিক লেখা এবং সৃজনশীল প্রকাশকে স্বাগত জানাই।',
      publicationsHeading: 'আমাদের প্রকাশনাসমূহ',
      publications: [
        {
          name: 'Hasi Khusi',
          frequency: 'মাসিক পত্রিকা',
          description:
            'নিয়মিত সাহিত্যপাঠ, সৃজনশীল প্রকাশ এবং মননশীল লেখার জন্য আমাদের মাসিক পত্রিকা।',
          editionLabel: 'মাসিক সংস্করণ',
        },
        {
          name: 'Kushakarni',
          frequency: 'বার্ষিক প্রকাশনা',
          description:
            'মৌলিক গদ্য, কবিতা, মনন ও বৌদ্ধিক অবদানকে কেন্দ্র করে আমাদের বার্ষিক সাহিত্য সংকলন।',
          editionLabel: 'বার্ষিক সংস্করণ',
        },
        {
          name: 'SIICVPRP Quarterly',
          frequency: 'ত্রৈমাসিক প্রকাশনা',
          description:
            'গবেষণামুখী দৃষ্টিভঙ্গি এবং চিন্তাশীল রচনা প্রকাশের জন্য আমাদের ত্রৈমাসিক প্রকাশনা।',
          editionLabel: 'ত্রৈমাসিক সংস্করণ',
        },
      ],
      submitHeading: 'আপনার লেখা জমা দিন',
      submitBody:
        'আগ্রহী লেখক ও অবদানকারীরা তাঁদের মৌলিক লেখা আমাদের প্রাতিষ্ঠানিক ইমেল ঠিকানার মাধ্যমে Kushakarni-তে জমা দিতে পারেন।',
      submitBtn: 'ইমেলের মাধ্যমে আপনার লেখা জমা দিন',
      orderHeading: 'অর্ডার ও প্রকাশনা অনুসন্ধান',
      orderBody:
        'আমাদের পত্রিকা বা প্রকাশনার কপি অর্ডার করতে অথবা উপলব্ধ সংস্করণ ও বই সম্পর্কে জানতে অনুগ্রহ করে সরাসরি WhatsApp-এ যোগাযোগ করুন।',
      orderWhatsAppBtn: 'পত্রিকা / প্রকাশনা অর্ডার করুন',
      orderWhatsAppMessage:
        'নমস্কার Kushakarni, আমি আপনাদের পত্রিকা বা প্রকাশনা অর্ডার করতে আগ্রহী। অনুগ্রহ করে উপলব্ধ সংস্করণ এবং অর্ডার করার পদ্ধতি জানাবেন।',
      enquireWhatsAppBtn: 'প্রকাশনা সম্পর্কে জানুন',
      enquireWhatsAppMessage:
        'নমস্কার Kushakarni, আমি আপনাদের পত্রিকা, বই এবং প্রকাশনা সম্পর্কে জানতে আগ্রহী।',
      orderFormNoticeTitle: 'অনলাইন অর্ডার ফর্ম বিজ্ঞপ্তি',
      orderFormNoticeBody:
        'পাবলিক অনলাইন প্রকাশনা অর্ডার ফর্মটি বর্তমানে উপলব্ধ নয়। অর্ডার বা প্রকাশনা সংক্রান্ত তথ্যের জন্য অনুগ্রহ করে উপরের WhatsApp বাটনগুলি ব্যবহার করুন।',
      bookListHeading: 'বইয়ের তালিকা',
      bookListBody:
        'Kushakarni-র সাথে যুক্ত উপলব্ধ প্রকাশনাগুলি সম্পর্কে জানতে আমাদের পাবলিক বইয়ের তালিকা দেখুন।',
      bookListBtn: 'বইয়ের তালিকা দেখুন',
      bookListUnavailable:
        'পাবলিক বইয়ের তালিকার নথিটি শীঘ্রই এখানে যুক্ত করা হবে। বর্তমান তালিকা জানতে অনুগ্রহ করে WhatsApp অথবা ইমেলের মাধ্যমে Kushakarni-র সাথে যোগাযোগ করুন।',
      catalogueHeading: 'প্রকাশনা ক্যাটালগ',
      catalogueBody:
        'প্রকাশিত হলে এখান থেকে SIICVPRP – Kushakarni-র অফিসিয়াল প্রকাশনা ক্যাটালগ PDF দেখতে ও ডাউনলোড করতে পারবেন।',
      catalogueUnavailable: 'আমাদের প্রকাশনা ক্যাটালগ শীঘ্রই উপলব্ধ হবে।',
      catalogueViewDownload: 'ক্যাটালগ দেখুন / ডাউনলোড করুন',
      socialHeading: 'Kushakarni-কে অনুসরণ করুন',
      socialLinks: {
        instagram: 'Kushakarni Instagram',
        facebook: 'Kushakarni Facebook',
        youtube: 'Kushakarni YouTube',
      },
    },
    footer: {
      quickLinks: 'দ্রুত লিংক',
      contactHeading: 'যোগাযোগের তথ্য',
      connectHeading: 'সামাজিক মাধ্যম ও চ্যানেল',
      copyright: '© 2026 SIICVPRP. সর্বস্বত্ব সংরক্ষিত।',
      addressValue:
        'ঝোড়হাট রাজবংশী পাড়া, ঝোড়হাট, আন্দুল, হাওড়া – ৭১১৩০২, পশ্চিমবঙ্গ, ভারত।',
    },
  },

  hi: {
    meta: {
      titles: {
        home: 'SIICVPRP — आधिकारिक संस्थागत वेबसाइट | Since 2020',
        classes: 'हमारी कक्षाएँ और शैक्षिक कार्यक्रम | SIICVPRP',
        counselling: 'काउंसलिंग सेवाएँ | SIICVPRP',
        kushakarni: 'Kushakarni — साहित्यिक एवं प्रकाशन पहल | SIICVPRP',
      },
    },
    nav: {
      home: 'होम',
      classes: 'हमारी कक्षाएँ',
      counselling: 'काउंसलिंग सेवाएँ',
      kushakarni: 'Kushakarni',
      menuOpen: 'नेविगेशन मेनू खोलें',
      menuClose: 'नेविगेशन मेनू बंद करें',
      languageLabel: 'भाषा चुनें',
    },
    common: {
      whatsappFloatLabel: 'WhatsApp पर SIICVPRP से संपर्क करें',
      whatsappGeneralMessage:
        'नमस्ते SIICVPRP, मैं सामान्य जानकारी प्राप्त करना चाहता/चाहती हूँ। कृपया विस्तृत जानकारी दें।',
      externalNotice:
        'सूचना: बाहरी Google Forms और दस्तावेज़ अपनी मूल भाषा में रहते हैं; वे वेबसाइट की भाषा बदलने पर स्वतः अनुवादित नहीं होते।',
      closePreview: 'पोस्टर पूर्वावलोकन बंद करें',
      viewFullPoster: 'पूरा पोस्टर देखें',
      founderLabel: 'संस्थापक',
      emailLabel: 'आधिकारिक ईमेल',
      phoneLabel: 'संपर्क नंबर',
      whatsappLabel: 'WhatsApp नंबर',
      addressLabel: 'पता',
    },
    home: {
      tagline: 'शिक्षा • मनोविज्ञान • अनुसंधान • संस्कृति • प्रकाशन',
      exploreClasses: 'हमारी कक्षाएँ देखें',
      contactUs: 'संपर्क करें',
      aboutHeading: 'हमारे बारे में',
      aboutBody:
        'Supragnopsyche Institute For Integral Consciousness Vedanta & Psychological Research & Publication (SIICVPRP), Since 2020, शिक्षा, मनोविज्ञान, समग्र चेतना, सांस्कृतिक विकास, अनुसंधान और प्रकाशन के लिए समर्पित एक संस्थान है। संस्थान का उद्देश्य एक ऐसा एकीकृत मंच तैयार करना है जहाँ शैक्षणिक अध्ययन, मनोवैज्ञानिक समझ, सांस्कृतिक गतिविधियाँ और बौद्धिक अन्वेषण साथ-साथ विकसित हो सकें। अपने शैक्षिक कार्यक्रमों, काउंसलिंग पहलों, सांस्कृतिक गतिविधियों और प्रकाशन परियोजनाओं के माध्यम से SIICVPRP ज्ञान, रचनात्मकता, जागरूकता और समग्र मानव विकास को प्रोत्साहित करता है।',
      visionHeading: 'दृष्टिकोण (Vision)',
      visionBody:
        'शिक्षा, मनोवैज्ञानिक समझ, सांस्कृतिक समृद्धि और अनुसंधान का एक एकीकृत मंच विकसित करना, जो व्यक्तियों को ज्ञान की खोज करने, जागरूकता बढ़ाने और समाज में सार्थक योगदान देने के लिए प्रोत्साहित करे।',
      missionHeading: 'उद्देश्य (Mission)',
      missionBody:
        'सार्थक शैक्षिक कार्यक्रमों, काउंसलिंग सेवाओं, रचनात्मक गतिविधियों और प्रकाशनों के माध्यम से सुलभ शिक्षा, मानसिक कल्याण, सांस्कृतिक सम्मान और शैक्षणिक अनुसंधान को बढ़ावा देना। हमारा उद्देश्य जिज्ञासा, आलोचनात्मक चिंतन, मानवीय मूल्यों और समग्र विकास का पोषण करना है।',
      pillarsHeading: 'संस्थागत पहल',
      pillars: {
        classesTitle: 'हमारी कक्षाएँ और कार्यक्रम',
        classesDesc:
          'सुव्यवस्थित शैक्षणिक कक्षाएँ, प्रमाणपत्र पाठ्यक्रम, फोटोग्राफी प्रशिक्षण, सांस्कृतिक सत्र और सामुदायिक अड्डा कार्यक्रम।',
        classesCta: 'हमारी कक्षाएँ देखें',
        counsellingTitle: 'काउंसलिंग सेवाएँ',
        counsellingDesc:
          'व्यक्तियों, विद्यार्थियों, परिवारों और वरिष्ठ नागरिकों के लिए नौ श्रेणियों में सहायक एवं सम्मानजनक काउंसलिंग मार्गदर्शन।',
        counsellingCta: 'काउंसलिंग सेवाएँ देखें',
        kushakarniTitle: 'Kushakarni प्रकाशन',
        kushakarniDesc:
          'हमारी साहित्यिक एवं प्रकाशन पहल — Hasi Khusi, Kushakarni और SIICVPRP Quarterly।',
        kushakarniCta: 'Kushakarni पृष्ठ देखें',
      },
      contactHeading: 'संपर्क करें',
      contactIntro:
        'सामान्य पूछताछ, शैक्षणिक कक्षाओं, काउंसलिंग व्यवस्था अथवा प्रकाशन संबंधी जानकारी के लिए SIICVPRP से संपर्क करें।',
      generalEnquiryBtn: 'सामान्य पूछताछ फ़ॉर्म',
      socialHeading: 'हमसे जुड़ें',
      socialLinks: {
        officialInstagram: 'आधिकारिक Instagram',
        officialFacebook: 'आधिकारिक Facebook',
        founderFacebook: 'संस्थापक का Facebook',
        kushakarniYoutube: 'Kushakarni YouTube',
        email: 'ईमेल करें',
        whatsapp: 'WhatsApp',
      },
      addressValue:
        'झोड़हाट राजबंशी पाड़ा, झोड़हाट, आंदुल, हावड़ा – 711302, पश्चिम बंगाल, भारत।',
      externalFormNote:
        'सामान्य पूछताछ फ़ॉर्म नए टैब में Google Form पर खुलता है। बाहरी फ़ॉर्म की भाषा स्वतः नहीं बदलती।',
    },
    classes: {
      pageTitle: 'हमारी कक्षाएँ और शैक्षिक कार्यक्रम',
      intro:
        'SIICVPRP सुव्यवस्थित कक्षाओं, विशेष पाठ्यक्रमों और शिक्षण कार्यक्रमों के माध्यम से शिक्षा एवं कौशल विकास के अवसर प्रदान करता है। हमारा उद्देश्य शैक्षणिक उत्कृष्टता, व्यावहारिक ज्ञान, रचनात्मकता और सतत सीखने को प्रोत्साहित करना है।',
      filterAll: 'सभी कार्यक्रम',
      categories: {
        academic: 'शैक्षणिक कक्षाएँ',
        'mental-health': 'प्रमाणपत्र एवं मानसिक स्वास्थ्य',
        photography: 'फोटोग्राफी पाठ्यक्रम',
        cultural: 'सांस्कृतिक कक्षाएँ',
        adda: 'अड्डा कार्यक्रम',
      },
      showingCount: (count, total) =>
        `कुल ${total} कार्यक्रमों में से ${count} दिखाए जा रहे हैं`,
      applyRegister: 'आवेदन / पंजीकरण करें',
      enquireWhatsApp: 'WhatsApp पर पूछें',
      whatsAppMessage: (courseTitle) =>
        `नमस्ते SIICVPRP, मैं आपकी वेबसाइट पर प्रदर्शित "${courseTitle}" पाठ्यक्रम के बारे में जानकारी प्राप्त करना चाहता/चाहती हूँ। कृपया विस्तृत जानकारी दें।`,
      registrationNote:
        '"आवेदन / पंजीकरण करें" पर क्लिक करने से नए टैब में Google Form खुलता है। बाहरी Google Form की भाषा स्वतः नहीं बदलती।',
      posterZoomHint: 'पूरे आकार में देखने के लिए पोस्टर पर क्लिक करें',
    },
    counselling: {
      pageTitle: 'काउंसलिंग सेवाएँ',
      subtitle: 'मन को समझना • व्यक्तियों का सहयोग • कल्याण को प्रोत्साहन',
      intro:
        'SIICVPRP मनोवैज्ञानिक समझ, व्यक्तिगत विकास, शैक्षिक समायोजन और भावनात्मक कल्याण को बढ़ावा देने के उद्देश्य से काउंसलिंग-आधारित सहायता प्रदान करता है। हमारी काउंसलिंग सेवाओं का उद्देश्य व्यक्तियों को एक सहायक और सम्मानजनक वातावरण प्रदान करना है जहाँ वे अपनी चिंताओं पर चर्चा कर सकें, संभावित समाधान खोज सकें और अधिक आत्म-समझ तथा व्यक्तिगत विकास की ओर बढ़ सकें।',
      servicesHeading: 'काउंसलिंग श्रेणियाँ',
      services: [
        {
          number: '01',
          title: 'व्यक्तिगत मनोवैज्ञानिक काउंसलिंग',
          description:
            'आत्म-समझ, व्यक्तिगत विकास और दैनिक मनोवैज्ञानिक या भावनात्मक चिंताओं के लिए सहायता।',
        },
        {
          number: '02',
          title: 'शैक्षिक काउंसलिंग',
          description:
            'शैक्षणिक समायोजन, सीखने की कठिनाइयों, शैक्षिक योजना और छात्र विकास से संबंधित सहायता।',
        },
        {
          number: '03',
          title: 'करियर मार्गदर्शन',
          description:
            'शैक्षिक अवसरों, करियर रुचियों, व्यावसायिक लक्ष्यों और करियर निर्णयों से संबंधित मार्गदर्शन।',
        },
        {
          number: '04',
          title: 'पारिवारिक काउंसलिंग',
          description:
            'पारिवारिक चिंताओं, संवाद और पारस्परिक संबंधों से संबंधित सहायता।',
        },
        {
          number: '05',
          title: 'ऑनलाइन काउंसलिंग',
          description:
            'ऑनलाइन संवाद माध्यम से काउंसलिंग की व्यवस्था।',
        },
        {
          number: '06',
          title: 'ऑफ़लाइन काउंसलिंग',
          description:
            'पूर्व अपॉइंटमेंट और संस्थागत व्यवस्था द्वारा व्यक्तिगत उपस्थिति में काउंसलिंग।',
        },
        {
          number: '07',
          title: 'छात्र व्यवहारगत मार्गदर्शन',
          description:
            'छात्र समायोजन, व्यवहार संबंधी चिंताओं, अध्ययन की आदतों और शैक्षिक विकास से संबंधित मार्गदर्शन।',
        },
        {
          number: '08',
          title: 'वृद्धजन काउंसलिंग',
          description:
            'वरिष्ठ नागरिकों के लिए मनोवैज्ञानिक और भावनात्मक कल्याण सहायता, जिसमें समायोजन और जीवन-गुणवत्ता संबंधी विषय शामिल हैं।',
        },
        {
          number: '09',
          title: 'अन्य काउंसलिंग सहायता',
          description:
            'अन्य उपलब्ध काउंसलिंग-संबंधित सहायता के बारे में पूछताछ।',
        },
      ],
      appointmentHeading: 'पूछताछ और अपॉइंटमेंट',
      appointmentNote:
        'उपलब्ध काउंसलिंग सेवाओं और अपॉइंटमेंट व्यवस्था के बारे में जानकारी के लिए कृपया सीधे WhatsApp पर SIICVPRP से संपर्क करें। यह सेवा सहायक मार्गदर्शन के लिए प्रदान की जाती है और आपातकालीन चिकित्सा उपचार का विकल्प नहीं है।',
      contactWhatsAppBtn: 'WhatsApp पर संपर्क करें',
      whatsAppMessage:
        'नमस्ते SIICVPRP, मैं आपकी काउंसलिंग सेवाओं के बारे में जानकारी प्राप्त करना चाहता/चाहती हूँ। कृपया सेवाओं और अपॉइंटमेंट की व्यवस्था के बारे में बताएं।',
    },
    kushakarni: {
      pageTitle: 'KUSHAKARNI',
      subtitle: 'साहित्य • रचनात्मकता • ज्ञान • अभिव्यक्ति',
      intro:
        'Kushakarni, SIICVPRP से जुड़ी एक साहित्यिक और प्रकाशन पहल है, जो रचनात्मक अभिव्यक्ति, बौद्धिक अन्वेषण, साहित्यिक योगदान और ज्ञान के आदान-प्रदान का मंच प्रदान करती है। अपने प्रकाशनों के माध्यम से Kushakarni लेखकों, पाठकों, विचारकों और रचनात्मक व्यक्तियों को साहित्यिक एवं बौद्धिक गतिविधियों में भाग लेने के लिए प्रोत्साहित करती है। हम इच्छुक योगदानकर्ताओं के सार्थक योगदान, मौलिक लेखन और रचनात्मक अभिव्यक्ति का स्वागत करते हैं।',
      publicationsHeading: 'हमारे प्रकाशन',
      publications: [
        {
          name: 'Hasi Khusi',
          frequency: 'मासिक पत्रिका',
          description:
            'नियमित साहित्यिक पाठ, रचनात्मक अभिव्यक्ति और विचारशील लेखन के लिए हमारी मासिक पत्रिका।',
          editionLabel: 'मासिक संस्करण',
        },
        {
          name: 'Kushakarni',
          frequency: 'वार्षिक प्रकाशन',
          description:
            'मौलिक गद्य, कविता, चिंतन और बौद्धिक योगदान को समर्पित हमारा वार्षिक साहित्यिक संकलन।',
          editionLabel: 'वार्षिक संस्करण',
        },
        {
          name: 'SIICVPRP Quarterly',
          frequency: 'त्रैमासिक प्रकाशन',
          description:
            'अनुसंधान-उन्मुख दृष्टिकोण और विचारशील लेखन साझा करने वाला हमारा त्रैमासिक प्रकाशन।',
          editionLabel: 'त्रैमासिक संस्करण',
        },
      ],
      submitHeading: 'अपना लेखन भेजें',
      submitBody:
        'इच्छुक लेखक और योगदानकर्ता अपना मौलिक लेखन हमारे आधिकारिक संस्थागत ईमेल पते के माध्यम से Kushakarni को भेज सकते हैं।',
      submitBtn: 'ईमेल के माध्यम से अपना लेखन भेजें',
      orderHeading: 'ऑर्डर एवं प्रकाशन पूछताछ',
      orderBody:
        'हमारी पत्रिकाओं या प्रकाशनों की प्रतियाँ मंगवाने अथवा उपलब्ध संस्करणों और पुस्तकों की जानकारी के लिए कृपया सीधे WhatsApp के माध्यम से संपर्क करें।',
      orderWhatsAppBtn: 'पत्रिका / प्रकाशन ऑर्डर करें',
      orderWhatsAppMessage:
        'नमस्ते Kushakarni, मैं आपकी पत्रिका या प्रकाशन मंगवाना चाहता/चाहती हूँ। कृपया उपलब्ध संस्करणों और ऑर्डर करने की प्रक्रिया की जानकारी दें।',
      enquireWhatsAppBtn: 'प्रकाशनों के बारे में पूछें',
      enquireWhatsAppMessage:
        'नमस्ते Kushakarni, मैं आपकी पत्रिकाओं, पुस्तकों और प्रकाशनों के बारे में जानकारी प्राप्त करना चाहता/चाहती हूँ।',
      orderFormNoticeTitle: 'ऑनलाइन ऑर्डर फ़ॉर्म सूचना',
      orderFormNoticeBody:
        'सार्वजनिक ऑनलाइन प्रकाशन ऑर्डर फ़ॉर्म वर्तमान में उपलब्ध नहीं है। ऑर्डर करने या प्रकाशन विवरण प्राप्त करने के लिए कृपया ऊपर दिए गए WhatsApp बटन का उपयोग करें।',
      bookListHeading: 'पुस्तक सूची',
      bookListBody:
        'Kushakarni से जुड़े उपलब्ध प्रकाशनों की जानकारी के लिए हमारी सार्वजनिक पुस्तक सूची देखें।',
      bookListBtn: 'पुस्तक सूची देखें',
      bookListUnavailable:
        'सार्वजनिक पुस्तक सूची दस्तावेज़ का लिंक शीघ्र ही यहाँ उपलब्ध कराया जाएगा। तब तक वर्तमान सूची के लिए कृपया WhatsApp या ईमेल के माध्यम से Kushakarni से संपर्क करें।',
      catalogueHeading: 'प्रकाशन कैटलॉग',
      catalogueBody:
        'जारी होने पर आप यहाँ से SIICVPRP – Kushakarni का आधिकारिक प्रकाशन कैटलॉग PDF देख और डाउनलोड कर सकते हैं।',
      catalogueUnavailable: 'हमारा प्रकाशन कैटलॉग शीघ्र ही उपलब्ध होगा।',
      catalogueViewDownload: 'कैटलॉग देखें / डाउनलोड करें',
      socialHeading: 'Kushakarni से जुड़ें',
      socialLinks: {
        instagram: 'Kushakarni Instagram',
        facebook: 'Kushakarni Facebook',
        youtube: 'Kushakarni YouTube',
      },
    },
    footer: {
      quickLinks: 'त्वरित लिंक',
      contactHeading: 'संपर्क विवरण',
      connectHeading: 'सोशल मीडिया और चैनल',
      copyright: '© 2026 SIICVPRP. सर्वाधिकार सुरक्षित।',
      addressValue:
        'झोड़हाट राजबंशी पाड़ा, झोड़हाट, आंदुल, हावड़ा – 711302, पश्चिम बंगाल, भारत।',
    },
  },
};

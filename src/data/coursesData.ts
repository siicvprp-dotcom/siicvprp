export type CourseCategory =
  | 'all'
  | 'academic'
  | 'mental-health'
  | 'photography'
  | 'cultural'
  | 'adda';

export interface CourseItem {
  id: string;
  title: string;
  meta: string;
  category: Exclude<CourseCategory, 'all'>;
  image: string;
  alt: string;
}

/**
 * Course posters catalogued strictly from the verified image assets uploaded
 * into this project. All titles and metadata reflect text printed directly on
 * each poster—no unverified teachers, fees, or details have been invented.
 */
export const COURSES_DATA: CourseItem[] = [
  // Academic Classes (Class 5–12)
  {
    id: 'languages-5-12',
    title: 'Bengali, English & Hindi Classes',
    meta: 'Class 5 – 12 · CBSE · WBBSE · WBCHSE · ICSE',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.10__2__34e0d235.jpeg',
    alt: 'SIICVPRP poster for Class 5 – 12 Bengali, English & Hindi Classes (CBSE, WBBSE, WBCHSE, ICSE)',
  },
  {
    id: 'mathematics-5-12',
    title: 'Mathematics',
    meta: 'Class 5 – 12 · WBBSE · WBCHSE · ICSE · CBSE',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.10_ba5d2560.jpeg',
    alt: 'SIICVPRP poster for Class 5 – 12 Mathematics (WBBSE, WBCHSE, ICSE, CBSE)',
  },
  {
    id: 'science-5-10',
    title: 'Science Classes (Life Science · Physical Science)',
    meta: 'Class 5 – 10 · CBSE · WBBSE',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.12__1__43b1085f.jpeg',
    alt: 'SIICVPRP poster for Class 5 – 10 Science Classes covering Life Science and Physical Science',
  },
  {
    id: 'icse-pcmb-5-12',
    title: 'Physics, Chemistry, Mathematics & Biology',
    meta: 'ICSE · Class 5 – 12',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.25__1__952bedd0.jpeg',
    alt: 'SIICVPRP poster for ICSE Class 5 – 12 Physics, Chemistry, Mathematics & Biology',
  },
  {
    id: 'physics-11-12',
    title: 'Physics Class',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.24__2__36401abe.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Physics Class, All Boards',
  },
  {
    id: 'chemistry-11-12',
    title: 'Chemistry Class',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.24__1__34016f6f.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Chemistry Class, All Boards',
  },
  {
    id: 'psychology-11-12',
    title: 'Psychology',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.22__1__1dd5a3df.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Psychology, All Boards',
  },
  {
    id: 'nutrition-11-12',
    title: 'Nutrition',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.24_e5d0aa4b.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Nutrition, All Boards',
  },
  {
    id: 'anthropology-11-12',
    title: 'Anthropology',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.22_b8f7f734.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Anthropology, All Boards',
  },
  {
    id: 'ai-5-12',
    title: 'Artificial Intelligence (AI)',
    meta: 'Class 5 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.23__1__9fb90707.jpeg',
    alt: 'SIICVPRP poster for Class 5 – 12 Artificial Intelligence (AI), All Boards',
  },
  {
    id: 'computer-science-11-12',
    title: 'Computer Science',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.23_76e73427.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Computer Science, All Boards',
  },
  {
    id: 'computer-application-11-12',
    title: 'Computer Application',
    meta: 'Class 11 – 12 · All Boards',
    category: 'academic',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.21__1__f6974eea.jpeg',
    alt: 'SIICVPRP poster for Class 11 – 12 Computer Application, All Boards',
  },

  // Certificate & Family Mental Health Courses
  {
    id: 'understand-your-partner-cert',
    title: 'Understand Your Partner',
    meta: 'Certificate Course · 6 Months',
    category: 'mental-health',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.19__1__c82fc8be.jpeg',
    alt: 'SIICVPRP poster for Certificate Course: Understand Your Partner, 6 Months',
  },
  {
    id: 'understand-your-partner-basic',
    title: 'Understand Your Partner — Basic',
    meta: 'Family Mental Health · 6 Months',
    category: 'mental-health',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.13_4e135521.jpeg',
    alt: 'SIICVPRP poster for Family Mental Health: Understand Your Partner Basic, 6 Months',
  },
  {
    id: 'understand-your-partner-intermediate',
    title: 'Understand Your Partner — Intermediate',
    meta: 'Family Mental Health · 6 Months',
    category: 'mental-health',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.17_43bef231.jpeg',
    alt: 'SIICVPRP poster for Family Mental Health: Understand Your Partner Intermediate, 6 Months',
  },
  {
    id: 'helping-critical-situation',
    title: 'Helping in Critical Situation',
    meta: 'Certificate Course · 6 Months',
    category: 'mental-health',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.12_f0d0760d.jpeg',
    alt: 'SIICVPRP poster for Certificate Course: Helping in Critical Situation, 6 Months',
  },

  // Photography Courses
  {
    id: 'photography-basic',
    title: 'Photography Course — Basic Level',
    meta: 'Camera handling, exposure & composition fundamentals',
    category: 'photography',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.15_d25d422f.jpeg',
    alt: 'SIICVPRP poster for Photography Course Basic Level',
  },
  {
    id: 'photography-intermediate',
    title: 'Photography Course — Intermediate Level',
    meta: 'Portrait lighting, editing & creative techniques',
    category: 'photography',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.15__1__8e298fbf.jpeg',
    alt: 'SIICVPRP poster for Photography Course Intermediate Level',
  },
  {
    id: 'photography-advanced',
    title: 'Photography Course — Advanced Level',
    meta: 'Advanced landscape, wildlife & professional fieldwork',
    category: 'photography',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.14_97343630.jpeg',
    alt: 'SIICVPRP poster for Photography Course Advanced Level',
  },
  {
    id: 'photography-post-advanced',
    title: 'Photography Course — Post-Advanced Level',
    meta: 'Commercial, fine-art & professional portfolio mastery',
    category: 'photography',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.13__1__4c567ce8.jpeg',
    alt: 'SIICVPRP poster for Photography Course Post-Advanced Level',
  },

  // Weekly Cultural Classes
  {
    id: 'cultural-dance',
    title: 'Dance Classes',
    meta: 'Weekly Cultural · Every Saturday / Sunday',
    category: 'cultural',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.11__1__7ecc8231.jpeg',
    alt: 'SIICVPRP poster for Weekly Cultural Dance Classes, Every Saturday / Sunday',
  },
  {
    id: 'cultural-drawing',
    title: 'Drawing Class',
    meta: 'Weekly Cultural · Every Sunday',
    category: 'cultural',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.18__2__819dfcb7.jpeg',
    alt: 'SIICVPRP poster for Weekly Cultural Drawing Class, Every Sunday',
  },
  {
    id: 'cultural-guitar',
    title: 'Guitar Class',
    meta: 'Weekly Cultural · Every Sunday',
    category: 'cultural',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.11_d2d792c8.jpeg',
    alt: 'SIICVPRP poster for Weekly Cultural Guitar Class, Every Sunday',
  },
  {
    id: 'cultural-recitation',
    title: 'Recitation Class',
    meta: 'Weekly Cultural · Every Sunday',
    category: 'cultural',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.18_443a02d1.jpeg',
    alt: 'SIICVPRP poster for Weekly Cultural Recitation Class, Every Sunday',
  },
  {
    id: 'cultural-origami',
    title: 'Origami Classes',
    meta: 'Weekly Cultural · Every Sunday',
    category: 'cultural',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.17__1__e12b6cff.jpeg',
    alt: 'SIICVPRP poster for Weekly Cultural Origami Classes, Every Sunday',
  },

  // Community Programmes (Adda)
  {
    id: 'adda-children',
    title: 'Adda for Children',
    meta: 'Programme · Weekly & Monthly',
    category: 'adda',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.19_03929432.jpeg',
    alt: 'SIICVPRP poster for Programme: Adda for Children, Weekly & Monthly',
  },
  {
    id: 'adda-teenagers',
    title: 'Adda for Teenagers',
    meta: 'Programme · Weekly & Monthly',
    category: 'adda',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.20_c1d53c7d.jpeg',
    alt: 'SIICVPRP poster for Programme: Adda for Teenagers, Weekly & Monthly',
  },
  {
    id: 'adda-young-age',
    title: 'Adda for Young Age People',
    meta: 'Programme · Weekly & Monthly',
    category: 'adda',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.21_6d12e441.jpeg',
    alt: 'SIICVPRP poster for Programme: Adda for Young Age People, Weekly & Monthly',
  },
  {
    id: 'adda-old-age',
    title: 'Adda for Old Age People',
    meta: 'Programme · Weekly & Monthly',
    category: 'adda',
    image: './assets/aistudio/WhatsApp_Image_2026-12-18_at_15.06.18__1__dab7a199.jpeg',
    alt: 'SIICVPRP poster for Programme: Adda for Old Age People, Weekly & Monthly',
  },
];

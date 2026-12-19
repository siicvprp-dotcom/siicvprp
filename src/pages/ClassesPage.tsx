import { useState, useEffect } from 'react';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';
import {
  COURSES_DATA,
  CourseCategory,
  CourseItem,
} from '../data/coursesData';
import { TranslationContent } from '../data/translations';
import { WhatsAppIcon } from '../components/BrandIcons';

interface ClassesPageProps {
  t: TranslationContent;
}

const CATEGORY_ORDER: CourseCategory[] = [
  'all',
  'academic',
  'mental-health',
  'photography',
  'cultural',
  'adda',
];

export function ClassesPage({ t }: ClassesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory>('all');
  const [previewCourse, setPreviewCourse] = useState<CourseItem | null>(null);

  useEffect(() => {
    if (!previewCourse) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPreviewCourse(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewCourse]);

  const filteredCourses =
    selectedCategory === 'all'
      ? COURSES_DATA
      : COURSES_DATA.filter((course) => course.category === selectedCategory);

  const getCategoryLabel = (cat: CourseCategory) =>
    cat === 'all' ? t.classes.filterAll : t.classes.categories[cat];

  return (
    <div>
      {/* Page Header */}
      <section className="bg-peacock-deep text-white border-b-2 border-gold-antique">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-gold-antique uppercase mb-3">
            {SITE_CONFIG.shortName} · {SITE_CONFIG.established}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-white max-w-3xl mx-auto">
            {t.classes.pageTitle}
          </h1>
          <div className="w-16 h-0.5 bg-gold-antique mx-auto my-5" aria-hidden="true" />
          <p className="text-base leading-[1.8] text-white/90 max-w-3xl mx-auto">
            {t.classes.intro}
          </p>
        </div>
      </section>

      {/* Filter Bar & Gallery */}
      <section className="bg-ivory py-10 sm:py-14 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6 mb-8 border-b border-gold-antique/30">
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label={t.classes.pageTitle}
            >
              {CATEGORY_ORDER.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[40px] px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-peacock text-white shadow-sm'
                        : 'bg-white text-teal-dark border border-gold-antique/30 hover:bg-blue-grey'
                    }`}
                  >
                    {getCategoryLabel(category)}
                  </button>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm text-grey-muted tabular-nums shrink-0">
              {t.classes.showingCount(filteredCourses.length, COURSES_DATA.length)}
            </p>
          </div>

          {/* 3-Col Desktop / 2-Col Tablet / 1-Col Mobile Poster Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {filteredCourses.map((course) => {
              const waMessage = t.classes.whatsAppMessage(course.title);
              return (
                <article
                  key={course.id}
                  className="bg-white border border-gold-antique/30 rounded-lg overflow-hidden flex flex-col shadow-[0_2px_10px_rgba(23,63,70,0.04)] hover:shadow-[0_6px_22px_rgba(23,63,70,0.09)] transition-shadow"
                >
                  {/* Original Poster Container — preserved aspect ratio, no cropping */}
                  <button
                    type="button"
                    onClick={() => setPreviewCourse(course)}
                    className="relative bg-blue-grey/40 aspect-square w-full overflow-hidden flex items-center justify-center p-2 group cursor-pointer focus-visible:outline-offset-[-2px]"
                    aria-label={`${t.common.viewFullPoster}: ${course.title}`}
                    title={t.classes.posterZoomHint}
                  >
                    <img
                      src={course.image}
                      alt={course.alt}
                      loading="lazy"
                      className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                      referrerPolicy="no-referrer"
                    />
                    <span className="sr-only">{t.common.viewFullPoster}</span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-teal-dark/80 text-white opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Card Details & Actions */}
                  <div className="p-5 flex flex-col flex-1 border-t border-blue-grey">
                    <p className="text-xs font-medium text-grey-muted mb-1.5 leading-snug">
                      {course.meta}
                    </p>
                    <h2 className="font-display text-lg font-semibold text-peacock-deep leading-snug mb-5">
                      {course.title}
                    </h2>

                    <div className="mt-auto flex flex-col gap-2.5">
                      <a
                        href={SITE_CONFIG.forms.courseRegistration}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-peacock text-white text-sm font-bold hover:bg-peacock-deep transition-colors whitespace-nowrap"
                      >
                        <span>{t.classes.applyRegister}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                      <a
                        href={buildWhatsAppUrl(waMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md bg-white text-peacock-deep border border-peacock text-sm font-bold hover:bg-blue-grey transition-colors whitespace-nowrap"
                      >
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>{t.classes.enquireWhatsApp}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* External Form Language Notice */}
          <p className="mt-10 pt-6 border-t border-gold-antique/25 text-xs sm:text-sm text-grey-muted text-center max-w-3xl mx-auto leading-relaxed">
            {t.classes.registrationNote}
          </p>
        </div>
      </section>

      {/* Lightbox Modal for Full-Size Poster Inspection */}
      {previewCourse && (
        <div
          className="fixed inset-0 z-50 bg-teal-dark/85 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="poster-preview-title"
          onClick={() => setPreviewCourse(null)}
        >
          <div
            className="bg-white rounded-lg max-w-3xl w-full max-h-[92vh] overflow-hidden flex flex-col border border-gold-antique/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-blue-grey bg-ivory/60">
              <div className="min-w-0">
                <h3
                  id="poster-preview-title"
                  className="font-display text-base sm:text-lg font-semibold text-peacock-deep truncate"
                >
                  {previewCourse.title}
                </h3>
                <p className="text-xs text-grey-muted truncate">{previewCourse.meta}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCourse(null)}
                aria-label={t.common.closePreview}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-teal-dark hover:bg-blue-grey transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 min-h-0 bg-blue-grey/40 p-3 sm:p-5 flex items-center justify-center overflow-auto">
              <img
                src={previewCourse.image}
                alt={previewCourse.alt}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-sm"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2.5 px-5 py-3.5 border-t border-blue-grey bg-white">
              <a
                href={SITE_CONFIG.forms.courseRegistration}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-md bg-peacock text-white text-sm font-bold hover:bg-peacock-deep transition-colors"
              >
                <span>{t.classes.applyRegister}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={buildWhatsAppUrl(t.classes.whatsAppMessage(previewCourse.title))}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-md bg-white text-peacock-deep border border-peacock text-sm font-bold hover:bg-blue-grey transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{t.classes.enquireWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

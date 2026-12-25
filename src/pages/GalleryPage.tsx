import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SafeImage } from '../components/SafeImage';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoKeywordSection } from '../components/SeoKeywordSection';
import { PageContentGuide } from '../components/PageContentGuide';
import { DEFAULT_SITE_ORIGIN, PAGE_SEO, ROUTES } from '../data/seoConfig';
import { GALLERY_EDITORIAL_GUIDE } from '../data/seoContentData';
import { BEFORE_AFTER_CASES, GALLERY_ITEMS, type GalleryCategory } from '../data/siteData';

const GALLERY_FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'living', label: 'Living & Sofas' },
  { id: 'kitchen', label: 'Kitchens' },
  { id: 'bathroom', label: 'Bathrooms' },
  { id: 'commercial', label: 'Handover & Kit' },
];

export function GalleryPage() {
  const seo = PAGE_SEO.gallery;
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: seo.path,
    keywords: [seo.primaryKeyword, ...seo.secondaryKeywords],
    ogImage: seo.ogImage,
    breadcrumbs: [
      { name: 'Home', path: ROUTES.home },
      { name: seo.breadcrumbLabel, path: seo.path },
    ],
    pageSchema: {
      '@type': 'CollectionPage',
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-IN',
      mainEntity: {
        '@type': 'ImageGallery',
        name: 'Coimbatore Before & After Deep Cleaning Photos',
        associatedMedia: GALLERY_ITEMS.map((item) => ({
          '@type': 'ImageObject',
          name: `${item.title} – ${item.locality}`,
          caption: item.alt,
          contentUrl: `${DEFAULT_SITE_ORIGIN}${item.image}`,
        })),
      },
    },
  });

  const [category, setCategory] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    category === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === category);

  useEffect(() => {
    setSelectedIndex(null);
  }, [category]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <>
      <Breadcrumbs currentLabel={seo.breadcrumbLabel} />
      {/* Header & Filters */}
      <section className="border-b border-[#E1E6E2] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C4D]">Work Gallery</p>
              <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#121816]">
                Deep Cleaning Project Gallery in Coimbatore
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#52605B]">
                Select any project to review the buildup addressed, crew duration, and final restored finish.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter gallery by room"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF2F0] p-1 self-start"
            >
              {GALLERY_FILTERS.map((f) => {
                const isActive = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setCategory(f.id)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#121816] shadow-sm'
                        : 'text-[#52605B] hover:text-[#121816]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Before & After Comparison Section */}
      <section className="border-b border-[#E1E6E2] bg-[#F7F8F7] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div data-aos="fade-up" className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F5C4D]">Interactive Comparison</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#121816] sm:text-3xl">
              Before & After Deep Cleaning Transformations in Coimbatore
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52605B] sm:text-base">
              Unedited apartment photos comparing kitchen chimney grease, borewell hard-water bathroom glass, and coffee-stained fabric upholstery before and after service.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <div key={item.id} data-aos="fade-up" data-aos-delay={idx * 70}>
                <BeforeAfterSlider item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 lg:py-20 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <h2 className="mb-8 font-display text-2xl font-bold tracking-[-0.02em] text-[#121816]">
            Completed Home, Kitchen & Bathroom Deep Cleaning Results
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#E1E6E2] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="text-left focus-visible:outline-offset-[-2px] flex flex-1 flex-col"
                >
                  <div className="overflow-hidden border-b border-[#E1E6E2] bg-[#EFF2F0]">
                    <SafeImage
                      src={item.image}
                      alt={item.alt}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="text-xs text-[#6D7B76]">
                        {item.locality} · {item.propertyMeta} ·{' '}
                        <span className="tabular-nums">{item.duration}</span>
                      </p>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#121816] group-hover:text-[#0F5C4D] transition-colors">
                        {item.title} – {item.locality}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                        {item.outcome}
                      </p>
                    </div>
                    <p className="mt-4 text-xs font-medium text-[#0F5C4D]">
                      Inspect job notes
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="border-t border-[#E1E6E2] bg-white py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#121816]">
              Book Home or Villa Deep Cleaning in Coimbatore
            </h2>
            <p className="mt-1.5 text-sm text-[#52605B]">
              Share your Coimbatore locality and property size for an instant flat-rate estimate.
            </p>
          </div>
          <Link
            to={ROUTES.contact}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F5C4D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#0B463B] whitespace-nowrap shrink-0"
          >
            Schedule Your Clean
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      <PageContentGuide guide={GALLERY_EDITORIAL_GUIDE} />

      <SeoKeywordSection seo={seo} />

      {/* Accessible Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#121816]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-lg bg-white shadow-xl lg:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close project view"
              className="absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E1E6E2] bg-white/95 text-[#121816] hover:bg-[#EFF2F0]"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>

            <div className="bg-[#EFF2F0] lg:col-span-7">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.alt}
                priority
                className="aspect-[4/3] h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 lg:col-span-5 lg:p-8">
              <div>
                <p className="text-xs text-[#6D7B76]">
                  {activeItem.locality} · {activeItem.propertyMeta}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#121816]">
                  {activeItem.title}
                </h2>

                <div className="mt-5 space-y-4 border-t border-[#E1E6E2] pt-5 text-sm">
                  <div>
                    <h3 className="text-xs font-semibold text-[#6D7B76]">Initial Condition</h3>
                    <p className="mt-1 leading-relaxed text-[#52605B]">
                      {activeItem.beforeIssue}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#6D7B76]">Restored Outcome</h3>
                    <p className="mt-1 leading-relaxed text-[#121816]">
                      {activeItem.outcome}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-[#6D7B76]">Crew Time</h3>
                    <p className="mt-1 font-mono text-[#0F5C4D] tabular-nums">
                      {activeItem.duration}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#E1E6E2] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E1E6E2] text-[#121816] hover:bg-[#F7F8F7]"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E1E6E2] text-[#121816] hover:bg-[#F7F8F7]"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <span className="ml-2 font-mono text-xs text-[#6D7B76] tabular-nums">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                <Link
                  to={ROUTES.contact}
                  className="text-sm font-medium text-[#0F5C4D] hover:text-[#0B463B] whitespace-nowrap"
                >
                  Book similar
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

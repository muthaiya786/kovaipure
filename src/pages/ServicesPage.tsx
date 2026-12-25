import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Clock, RefreshCw } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoKeywordSection } from '../components/SeoKeywordSection';
import { PageContentGuide } from '../components/PageContentGuide';
import { PAGE_SEO, ROUTES } from '../data/seoConfig';
import { SERVICES_EDITORIAL_GUIDE } from '../data/seoContentData';
import { PRICING_TABLE, SERVICES, type ServiceCategory } from '../data/siteData';

const FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'specialized', label: 'Specialized' },
  { id: 'commercial', label: 'Commercial' },
];

export function ServicesPage() {
  const seo = PAGE_SEO.services;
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
      '@type': 'ItemList',
      name: 'Deep Cleaning Services in Coimbatore',
      itemListElement: SERVICES.map((service, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'Service',
          name: `${service.name} in Coimbatore`,
          description: service.summary,
          areaServed: 'Coimbatore, Tamil Nadu',
          provider: {
            '@type': 'LocalBusiness',
            name: 'Kovai Pure',
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'INR',
            price: String(service.startingPrice),
            availability: 'https://schema.org/InStock',
          },
        },
      })),
    },
  });

  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <>
      <Breadcrumbs currentLabel={seo.breadcrumbLabel} />
      {/* Page Intro & Interactive Filter Bar */}
      <section className="border-b border-[#E1E6E2] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C4D]">Services & Rates</p>
              <h1 className="mt-3 font-display text-[clamp(2rem,3.5vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#121816]">
                Deep Cleaning Services & Prices in Coimbatore
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#52605B]">
                Flat-rate estimates with machines, fresh microfiber kits, and low-VOC cleaning supplies included. No surprise add-ons on completion.
              </p>
            </div>

            {/* Functional Segmented Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter cleaning services"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#EFF2F0] p-1 self-start"
            >
              {FILTERS.map((filter) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(filter.id)}
                    className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white text-[#121816] shadow-sm'
                        : 'text-[#52605B] hover:text-[#121816]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Services Catalog */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] space-y-8 px-6">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              data-aos="fade-up"
              className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-[#E1E6E2] bg-white lg:grid-cols-12"
            >
              <div className="bg-[#EFF2F0] lg:col-span-5">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6 lg:col-span-7 lg:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#6D7B76]">
                      {service.categoryLabel} · {service.idealFor}
                    </span>
                    <span className="font-mono text-sm font-medium text-[#0F5C4D] tabular-nums">
                      From ₹{service.startingPrice.toLocaleString('en-IN')}{' '}
                      <span className="font-sans text-xs font-normal text-[#6D7B76]">
                        {service.unitLabel}
                      </span>
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#121816]">
                    {service.index}. {service.name} in Coimbatore
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#52605B] sm:text-base">
                    {service.description}
                  </p>

                  <h3 className="mt-5 text-xs font-semibold text-[#121816]">
                    Included in This Deep Cleaning Service
                  </h3>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#52605B]">
                    {service.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={2} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-[#E1E6E2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#6D7B76]">
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Clock className="h-3.5 w-3.5 text-[#52605B]" strokeWidth={1.75} />
                      {service.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <RefreshCw className="h-3.5 w-3.5 text-[#52605B]" strokeWidth={1.75} />
                      {service.frequency}
                    </span>
                  </div>

                  <Link
                    to={`${ROUTES.contact}?service=${encodeURIComponent(service.name)}`}
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md bg-[#0F5C4D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0B463B] whitespace-nowrap shrink-0"
                  >
                    Book This Service
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Transparent Coimbatore Rate Matrix */}
      <section className="border-t border-[#E1E6E2] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div data-aos="fade-up" className="max-w-xl">
            <p className="text-sm font-medium text-[#0F5C4D]">Transparent Pricing</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
              Home & Office Deep Cleaning Rate Card in Coimbatore
            </h2>
            <p className="mt-2 text-sm text-[#52605B]">
              Final pricing is confirmed before arrival based on exact bathroom count, kitchen grease level, and balcony area.
            </p>
          </div>

          <div data-aos="fade-up" className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-y border-[#E1E6E2] text-xs font-semibold text-[#52605B]">
                  <th className="py-3.5 pr-4">Property Type</th>
                  <th className="py-3.5 px-4">Approx. Area</th>
                  <th className="py-3.5 px-4">Furnished</th>
                  <th className="py-3.5 px-4">Empty / Handover</th>
                  <th className="py-3.5 px-4">Crew</th>
                  <th className="py-3.5 pl-4 text-right">Est. Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E6E2] text-sm">
                {PRICING_TABLE.map((row) => (
                  <tr key={row.property} className="hover:bg-[#F7F8F7] transition-colors">
                    <td className="py-4 pr-4 font-display font-semibold text-[#121816]">
                      {row.property}
                    </td>
                    <td className="py-4 px-4 text-[#52605B] tabular-nums">{row.approxArea}</td>
                    <td className="py-4 px-4 font-mono font-medium text-[#0F5C4D] tabular-nums">
                      {row.furnishedRate}
                    </td>
                    <td className="py-4 px-4 font-mono text-[#121816] tabular-nums">
                      {row.emptyRate}
                    </td>
                    <td className="py-4 px-4 text-[#52605B]">{row.crewSize}</td>
                    <td className="py-4 pl-4 text-right text-[#52605B] tabular-nums">
                      {row.duration}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* AEO Direct Comparison Block */}
          <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E1E6E2] pt-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-display text-xl font-bold text-[#121816]">
                Deep Cleaning vs. Regular Housekeeping in Coimbatore
              </h2>
            </div>
            <div className="lg:col-span-7 text-sm leading-relaxed text-[#52605B] sm:text-base">
              <p>
                Daily housekeeping handles surface sweeping, wet mopping, and dish counters. Professional deep cleaning in Coimbatore targets stubborn layers missed for months: baked-on oil inside modular kitchen chimney baffles, borewell calcium hard-water stains on bathroom shower glass, packed red-soil dust inside sliding UPVC window tracks, ceiling fan blades, tile grout lines, and sofa or mattress allergens extracted via low-moisture HEPA-13 steam cleaning across RS Puram, Peelamedu, Race Course, and Saravanampatti.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageContentGuide guide={SERVICES_EDITORIAL_GUIDE} />

      <SeoKeywordSection seo={seo} />
    </>
  );
}

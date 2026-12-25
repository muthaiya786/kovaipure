import { Link } from 'react-router-dom';
import { ArrowRight, Check, Leaf, ShieldCheck, Users } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SafeImage } from '../components/SafeImage';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoKeywordSection } from '../components/SeoKeywordSection';
import { PageContentGuide } from '../components/PageContentGuide';
import { PAGE_SEO, ROUTES } from '../data/seoConfig';
import {
  ABOUT_EDITORIAL_GUIDE,
  PRODUCTS_AND_MACHINES,
} from '../data/seoContentData';
import { COIMBATORE_LOCALITIES, IMAGES } from '../data/siteData';

const MILESTONES = [
  { value: '2020', label: 'Founded in RS Puram, Coimbatore' },
  { value: '1,400+', label: 'Residential & commercial cleans completed' },
  { value: '24', label: 'Full-time background-verified specialists' },
  { value: '96%', label: 'Repeat or referred local clientele' },
];

const PRINCIPLES = [
  {
    icon: Leaf,
    title: 'Low-VOC Eco-Friendly Cleaning Solutions',
    description:
      'Every kitchen degreaser, floor neutralizer, and glass solution is biodegradable and free from pungent ammonia or hydrochloric acid fumes.',
  },
  {
    icon: ShieldCheck,
    title: 'Background-Verified Cleaning Crew in Coimbatore',
    description:
      'We do not outsource jobs to anonymous gig laborers. Our technicians are full-time trained staff wearing clean uniforms and carrying ID badges.',
  },
  {
    icon: Users,
    title: 'Room-by-Room Deep Cleaning Checklist',
    description:
      'Every appointment concludes with a joint walkthrough covering window tracks, bathroom grout, exhaust blades, and under-appliance dust.',
  },
];

export function AboutPage() {
  const seo = PAGE_SEO.about;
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
      '@type': 'AboutPage',
      name: seo.title,
      description: seo.description,
      inLanguage: 'en-IN',
    },
  });

  return (
    <>
      <Breadcrumbs currentLabel={seo.breadcrumbLabel} />
      {/* Editorial Header */}
      <section className="border-b border-[#E1E6E2] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#0F5C4D]">About Kovai Pure</p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.03em] text-[#121816]">
              About Our Deep Cleaning Services in Coimbatore
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#52605B] sm:text-lg">
              Standard daily mopping only shifts surface dust. Founded in RS Puram in 2020, Kovai Pure provides machine-assisted residential, villa, kitchen, bathroom, sofa, and office deep cleaning services in Coimbatore—tackling fine red-soil dust, borewell hard-water limescale, and cooking grease without harsh ammonia fumes or hidden fees.
            </p>
          </div>

          {/* 4-column tabular milestones */}
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-[#E1E6E2] pt-8 lg:grid-cols-4">
            {MILESTONES.map((item) => (
              <div key={item.value}>
                <p className="font-mono text-2xl font-medium text-[#121816] tabular-nums sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm text-[#52605B]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Safety Split */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div data-aos="fade-up" className="lg:col-span-6">
              <div className="overflow-hidden rounded-lg border border-[#E1E6E2] bg-[#EFF2F0] lg:h-full">
                <SafeImage
                  src={IMAGES.equipment}
                  alt="Eco-friendly deep cleaning glass spray bottles, color-coded microfiber cloths, and HEPA vacuum attachment"
                  className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full"
                />
              </div>
            </div>

            <div data-aos="fade-up" className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#0F5C4D]">Equipment & Protocol</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
                Eco-Friendly Deep Cleaning Equipment & Methods
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#52605B] sm:text-base">
                Coimbatore homes blend polished vitrified tiles, Italian marble, wooden wardrobes, and toughened glass partitions. Using the wrong acid or stiff bristle ruins finishes permanently. We calibrate every tool and solution to the surface.
              </p>

              <h3 className="mt-6 text-sm font-semibold text-[#121816]">
                Surface-Safe Tools & HEPA-13 Filtration
              </h3>
              <ul className="mt-3 space-y-3 text-sm text-[#121816]">
                {[
                  'Color-coded microfiber cloths separating kitchen, bath, and glass',
                  'HEPA-13 vacuum filtration trapping fine red-soil allergens and dust mites',
                  'High-temperature pressurized steam for chemical-light sanitization',
                  'pH-neutral marble polishers and non-etching organic limescale removers',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={2} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Principles */}
      <section className="border-y border-[#E1E6E2] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div data-aos="fade-up" className="max-w-xl">
            <p className="text-sm font-medium text-[#0F5C4D]">Our Standards</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
              Our Deep Cleaning Quality & Safety Standards
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PRINCIPLES.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  data-aos="fade-up"
                  data-aos-delay={idx * 80}
                  className="border-t border-[#E1E6E2] pt-6"
                >
                  <Icon className="h-5 w-5 text-[#0F5C4D]" strokeWidth={1.75} />
                  <h3 className="mt-4 font-display text-lg font-semibold text-[#121816]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                    {p.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Local Coverage Directory */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#0F5C4D]">Service Footprint</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
                Coimbatore Deep Cleaning Coverage from RS Puram
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52605B]">
                We also schedule weekend estate and villa visits toward Pollachi Road, Mettupalayam Road, and Neelambur upon advance notice.
              </p>
              <Link
                to={ROUTES.contact}
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F5C4D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B463B]"
              >
                Check Slot Availability
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 border-t border-[#E1E6E2] pt-6 sm:grid-cols-3 lg:col-span-7 lg:border-t-0 lg:pt-2">
              {COIMBATORE_LOCALITIES.map((area) => (
                <div
                  key={area}
                  className="border-b border-[#E1E6E2] pb-2.5 text-sm font-medium text-[#121816]"
                >
                  {area}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cleaning Products & Equipment Breakdown */}
      <section className="border-t border-[#E1E6E2] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div data-aos="fade-up" className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F5C4D]">Our Products & Machines</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
              Deep Cleaning Machines & Eco-Safe Products We Use
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52605B] sm:text-base">
              Every Coimbatore home receives calibrated industrial machinery matched with biodegradable, surface-specific agents designed for vitrified tiles, Italian marble, modular chimneys, borewell-scaled glass, and upholstery fabrics.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS_AND_MACHINES.map((prod, idx) => (
              <article
                key={prod.name}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 60}
                className="flex flex-col justify-between rounded-lg border border-[#E1E6E2] bg-[#F7F8F7] p-6"
              >
                <div>
                  <p className="text-xs font-medium text-[#0F5C4D]">{prod.category}</p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#121816]">
                    {prod.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52605B]">
                    {prod.purpose}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E1E6E2] pt-3 text-xs text-[#6D7B76]">
                  {prod.safetyNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageContentGuide guide={ABOUT_EDITORIAL_GUIDE} />

      <SeoKeywordSection seo={seo} />
    </>
  );
}

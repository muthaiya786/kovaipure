import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { SafeImage } from '../components/SafeImage';
import { FaqAccordion } from '../components/FaqAccordion';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SeoKeywordSection } from '../components/SeoKeywordSection';
import { PageContentGuide } from '../components/PageContentGuide';
import { PAGE_SEO, ROUTES } from '../data/seoConfig';
import {
  HOME_ADDITIONAL_FAQS,
  HOME_EDITORIAL_GUIDE,
  LOCAL_NEIGHBORHOOD_INSIGHTS,
} from '../data/seoContentData';
import {
  BEFORE_AFTER_CASES,
  COIMBATORE_LOCALITIES,
  FAQS,
  IMAGES,
  PROCESS_STEPS,
  SERVICES,
  TESTIMONIALS,
} from '../data/siteData';

export function HomePage() {
  const seo = PAGE_SEO.home;
  useDocumentMeta({
    title: seo.title,
    description: seo.description,
    canonicalPath: seo.path,
    keywords: [seo.primaryKeyword, ...seo.secondaryKeywords],
    ogImage: seo.ogImage,
    breadcrumbs: [{ name: 'Home', path: ROUTES.home }],
  });

  const featuredHome = SERVICES[0];
  const secondaryServices = SERVICES.slice(1, 5);

  return (
    <>
      {/* Hero Section */}
      <section className="border-b border-[#E1E6E2] bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-12 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-5">
              <p className="text-sm font-medium text-[#0F5C4D]">
                Coimbatore · Residential & Commercial Care
              </p>
              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#121816]">
                Deep Cleaning Services in Coimbatore
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-[#52605B]">
                Trusted residential and commercial deep cleaning in Coimbatore covering RS Puram, Race Course, Peelamedu, Saibaba Colony, and Saravanampatti. We remove red-soil dust, borewell hard-water limescale, and baked-on kitchen grease with HEPA-13 vacuums and eco-safe agents.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to={ROUTES.contact}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F5C4D] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#0B463B] whitespace-nowrap shrink-0"
                >
                  Book Deep Cleaning
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <Link
                  to={ROUTES.services}
                  className="nav-link-underline text-sm font-medium text-[#121816] hover:text-[#0F5C4D] whitespace-nowrap shrink-0"
                >
                  View Pricing & Services
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-[#E1E6E2] bg-[#EFF2F0] lg:h-full">
                <SafeImage
                  src={IMAGES.heroLiving}
                  alt="Sunlit minimalist living room in Coimbatore after deep cleaning by Kovai Pure"
                  priority
                  className="aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-full"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#E1E6E2] pt-8 lg:grid-cols-4 lg:gap-8">
            <div>
              <p className="font-mono text-2xl font-medium tracking-tight text-[#121816] tabular-nums">
                1,400+
              </p>
              <p className="mt-1 text-sm text-[#52605B]">
                Homes & villas cleaned since 2020
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tracking-tight text-[#121816] tabular-nums">
                4.9 / 5
              </p>
              <p className="mt-1 text-sm text-[#52605B]">
                Average local homeowner rating
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tracking-tight text-[#121816] tabular-nums">
                48 hrs
              </p>
              <p className="mt-1 text-sm text-[#52605B]">
                Free re-clean guarantee window
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium tracking-tight text-[#121816] tabular-nums">
                ₹0
              </p>
              <p className="mt-1 text-sm text-[#52605B]">
                Travel surcharge inside city limits
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Asymmetric Bento Grid */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div
            data-aos="fade-up"
            className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <p className="text-sm font-medium text-[#0F5C4D]">Specialized Care</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816] sm:text-4xl">
                Core Deep Cleaning Services in Coimbatore
              </h2>
            </div>
            <Link
              to={ROUTES.services}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C4D] hover:text-[#0B463B] whitespace-nowrap shrink-0"
            >
              See all 6 services & rates
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {/* Marquee Featured Card */}
            <article
              data-aos="fade-up"
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#E1E6E2] bg-white lg:col-span-7"
            >
              <div className="overflow-hidden border-b border-[#E1E6E2] bg-[#EFF2F0]">
                <SafeImage
                  src={featuredHome.image}
                  alt={featuredHome.imageAlt}
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#6D7B76]">
                    <span>{featuredHome.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{featuredHome.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">From ₹{featuredHome.startingPrice.toLocaleString('en-IN')}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#121816]">
                    {featuredHome.index}. {featuredHome.name} in Coimbatore
                  </h3>
                  <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#52605B] sm:text-base">
                    {featuredHome.summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 text-sm text-[#52605B]">
                    {featuredHome.inclusions.slice(0, 4).map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]" strokeWidth={2} />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 pt-5 border-t border-[#E1E6E2]">
                  <Link
                    to={`${ROUTES.contact}?service=${encodeURIComponent(featuredHome.name)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C4D] hover:text-[#0B463B]"
                  >
                    Request full home estimate
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                </div>
              </div>
            </article>

            {/* Right Column Stack: Kitchen & Bathroom */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {secondaryServices.slice(0, 2).map((service) => (
                <article
                  key={service.id}
                  data-aos="fade-up"
                  className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[#E1E6E2] bg-white"
                >
                  <div className="overflow-hidden border-b border-[#E1E6E2] bg-[#EFF2F0]">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#6D7B76]">
                        <span>{service.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">From ₹{service.startingPrice.toLocaleString('en-IN')}</span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-semibold text-[#121816]">
                        {service.index}. {service.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                        {service.summary}
                      </p>
                    </div>
                    <Link
                      to={`${ROUTES.contact}?service=${encodeURIComponent(service.name)}`}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#0F5C4D] hover:text-[#0B463B]"
                    >
                      Book service
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom 2 Services */}
            {secondaryServices.slice(2, 4).map((service) => (
              <article
                key={service.id}
                data-aos="fade-up"
                className="group grid grid-cols-1 overflow-hidden rounded-lg border border-[#E1E6E2] bg-white sm:grid-cols-12 lg:col-span-6"
              >
                <div className="overflow-hidden bg-[#EFF2F0] sm:col-span-5">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="aspect-[4/3] w-full object-cover sm:aspect-auto sm:h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#6D7B76]">
                      <span>{service.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">From ₹{service.startingPrice.toLocaleString('en-IN')}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#121816]">
                      {service.index}. {service.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                      {service.summary}
                    </p>
                  </div>
                  <Link
                    to={`${ROUTES.contact}?service=${encodeURIComponent(service.name)}`}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#0F5C4D] hover:text-[#0B463B]"
                  >
                    Book service
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before & After Proof Section */}
      <section className="border-t border-[#E1E6E2] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div
            data-aos="fade-up"
            className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0F5C4D]">Verified Results</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816] sm:text-4xl">
                Before & After Deep Cleaning Results in Coimbatore
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#52605B] sm:text-base">
                Real apartment transformations across RS Puram, Peelamedu, and Saibaba Colony. Drag each slider to inspect grease removal, hard-water glass descaling, and fabric stain extraction.
              </p>
            </div>
            <Link
              to={ROUTES.gallery}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C4D] hover:text-[#0B463B] whitespace-nowrap shrink-0"
            >
              View full before & after gallery
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {BEFORE_AFTER_CASES.map((item, idx) => (
              <div key={item.id} data-aos="fade-up" data-aos-delay={idx * 70}>
                <BeforeAfterSlider item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Sequence */}
      <section className="border-y border-[#E1E6E2] bg-[#F7F8F7] py-16 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div data-aos="fade-up" className="max-w-xl">
            <p className="text-sm font-medium text-[#0F5C4D]">How It Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
              How Our Home Deep Cleaning Process Works
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="border-t border-[#E1E6E2] pt-6"
              >
                <span className="font-mono text-sm font-medium text-[#0F5C4D] tabular-nums">
                  {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#121816]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials (Proof adjacent to process & service claims) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div data-aos="fade-up" className="max-w-xl">
            <p className="text-sm font-medium text-[#0F5C4D]">Local Feedback</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
              Coimbatore Deep Cleaning Customer Reviews
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <figure
                key={t.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="flex flex-col justify-between rounded-lg border border-[#E1E6E2] bg-white p-6"
              >
                <div>
                  <h3 className="mb-3 font-display text-sm font-semibold text-[#0F5C4D]">
                    {t.serviceUsed} · {t.locality}
                  </h3>
                  <blockquote className="text-sm leading-relaxed text-[#121816]">
                    “{t.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-[#E1E6E2] pt-4">
                  <p className="font-display text-sm font-semibold text-[#121816]">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6D7B76]">
                    {t.role} · {t.locality}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Local GEO Service Area & Neighborhood Cleaning Needs */}
      <section className="border-y border-[#E1E6E2] bg-[#EFF2F0] py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C4D]">
                <MapPin className="h-4 w-4" strokeWidth={1.75} />
                <span>Local Coverage</span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#121816] sm:text-3xl">
                Local Deep Cleaning Service Areas in Coimbatore
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
                Same-week scheduling with zero travel surcharge inside Coimbatore Corporation limits.
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="text-sm leading-8 text-[#121816]">
                {COIMBATORE_LOCALITIES.join('  ·  ')}
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#CBD3CE] pt-10 md:grid-cols-2 lg:grid-cols-4">
            {LOCAL_NEIGHBORHOOD_INSIGHTS.map((item) => (
              <article
                key={item.area}
                data-aos="fade-up"
                className="flex flex-col justify-between rounded-lg border border-[#E1E6E2] bg-white p-5"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-[#121816]">
                    {item.area}
                  </h3>
                  <p className="mt-1 text-xs text-[#6D7B76]">{item.propertyType}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#52605B]">
                    {item.commonChallenge}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#E1E6E2] pt-3 text-xs font-medium leading-relaxed text-[#0F5C4D]">
                  {item.recommendedSolution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageContentGuide guide={HOME_EDITORIAL_GUIDE} />

      {/* AEO Direct Answers FAQ Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div data-aos="fade-up" className="lg:col-span-4">
              <p className="text-sm font-medium text-[#0F5C4D]">Quick Answers</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816]">
                Deep Cleaning FAQs for Coimbatore Homes & Offices
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#52605B]">
                Straightforward details on pricing, crew time, safe chemical usage, hard-water treatment, GST billing, and weekend scheduling.
              </p>
            </div>
            <div data-aos="fade-up" className="lg:col-span-8">
              <FaqAccordion items={[...FAQS, ...HOME_ADDITIONAL_FAQS]} />
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Conversion Footer Banner */}
      <section className="border-t border-[#E1E6E2] bg-white py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-[#121816] sm:text-3xl">
              Book Professional Deep Cleaning in Coimbatore
            </h2>
            <p className="mt-2 text-sm text-[#52605B] sm:text-base">
              Get an exact flat-rate quote in under 2 minutes with no obligation.
            </p>
          </div>
          <Link
            to={ROUTES.contact}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F5C4D] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B463B] whitespace-nowrap shrink-0"
          >
            Request Free Quote
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      <SeoKeywordSection seo={seo} />
    </>
  );
}

import { Link } from 'react-router-dom';
import { BUSINESS_INFO, COIMBATORE_LOCALITIES, SERVICES } from '../data/siteData';
import { ROUTES } from '../data/seoConfig';

export function Footer() {
  return (
    <footer className="border-t border-[#E1E6E2] bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="font-display text-xl font-bold tracking-[-0.03em] text-[#121816]"
            >
              {BUSINESS_INFO.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#52605B]">
              Dedicated deep cleaning specialists serving apartments, independent villas, and commercial spaces across Coimbatore with eco-friendly agents and trained staff.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-[#52605B]">
              <p className="text-[#121816] font-medium">{BUSINESS_INFO.address}</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="hover:text-[#0F5C4D] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
                <span aria-hidden="true" className="mx-2 text-[#CBD3CE]">·</span>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#0F5C4D] transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="text-xs text-[#6D7B76]">{BUSINESS_INFO.hours}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold text-[#121816]">Deep Cleaning Pages</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52605B]">
              <li><Link to={ROUTES.home} className="hover:text-[#0F5C4D] transition-colors">Home</Link></li>
              <li><Link to={ROUTES.about} className="hover:text-[#0F5C4D] transition-colors">About Us</Link></li>
              <li><Link to={ROUTES.services} className="hover:text-[#0F5C4D] transition-colors">Services & Rates</Link></li>
              <li><Link to={ROUTES.gallery} className="hover:text-[#0F5C4D] transition-colors">Before & After Gallery</Link></li>
              <li><Link to={ROUTES.contact} className="hover:text-[#0F5C4D] transition-colors">Book Deep Cleaning</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-[#121816]">Deep Cleaning Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52605B]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`${ROUTES.contact}?service=${encodeURIComponent(service.name)}`}
                    className="hover:text-[#0F5C4D] transition-colors"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Local GEO Service Areas */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-semibold text-[#121816]">
              Coimbatore Service Areas
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#52605B]">
              {COIMBATORE_LOCALITIES.slice(0, 12).join(' · ')}
            </p>
            <p className="mt-3 text-xs text-[#6D7B76]">
              {BUSINESS_INFO.serviceAreaSummary}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#E1E6E2] pt-6 text-xs text-[#6D7B76] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. Deep Cleaning Services in Coimbatore, Tamil Nadu.</p>
          <p className="flex flex-wrap items-center gap-2">
            <span>48-Hour Re-Clean Promise</span>
            <span aria-hidden="true">·</span>
            <a href="/sitemap.xml" className="hover:text-[#0F5C4D] transition-colors">
              XML Sitemap
            </a>
            <span aria-hidden="true">·</span>
            <a href="/robots.txt" className="hover:text-[#0F5C4D] transition-colors">
              Robots
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

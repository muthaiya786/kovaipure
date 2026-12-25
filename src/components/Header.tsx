import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { ROUTES } from '../data/seoConfig';

const NAV_LINKS = [
  { label: 'Home', to: ROUTES.home },
  { label: 'About', to: ROUTES.about },
  { label: 'Services', to: ROUTES.services },
  { label: 'Gallery', to: ROUTES.gallery },
  { label: 'Contact', to: ROUTES.contact },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F8F7]/95 backdrop-blur-sm border-b border-[#E1E6E2]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-display text-xl font-bold tracking-[-0.03em] text-[#121816] whitespace-nowrap shrink-0"
        >
          Kovai Pure
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52605B]"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-[1.5px] after:w-full after:origin-left after:bg-[#0F5C4D] after:transition-transform after:duration-200 ${
                  isActive
                    ? 'text-[#121816] after:scale-x-100'
                    : 'hover:text-[#121816] after:scale-x-0 hover:after:scale-x-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to={ROUTES.contact}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0F5C4D] px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#0B463B] whitespace-nowrap shrink-0"
          >
            Book Cleaning
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E1E6E2] bg-white text-[#121816] md:hidden shrink-0"
          >
            {mobileOpen ? <X className="h-5 w-5" strokeWidth={1.75} /> : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E1E6E2] bg-white md:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-[1200px] flex-col px-6 py-4 gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-md px-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF2F0] text-[#0F5C4D]'
                      : 'text-[#121816] hover:bg-[#F7F8F7]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 mt-2 border-t border-[#E1E6E2]">
              <Link
                to={ROUTES.contact}
                className="flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#0F5C4D] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0B463B]"
              >
                Book Cleaning
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

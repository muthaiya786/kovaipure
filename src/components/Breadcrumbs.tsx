import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { ROUTES } from '../data/seoConfig';

interface BreadcrumbsProps {
  currentLabel: string;
}

export function Breadcrumbs({ currentLabel }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b border-[#E1E6E2] bg-[#F7F8F7]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-3">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#52605B]">
          <li>
            <Link
              to={ROUTES.home}
              className="hover:text-[#0F5C4D] transition-colors font-medium"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#CBD3CE]">
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </li>
          <li aria-current="page" className="font-medium text-[#121816]">
            {currentLabel}
          </li>
        </ol>
      </div>
    </nav>
  );
}

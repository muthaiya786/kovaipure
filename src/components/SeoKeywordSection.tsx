import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PageSeoMeta } from '../data/seoConfig';

interface SeoKeywordSectionProps {
  seo: PageSeoMeta;
}

export function SeoKeywordSection({ seo }: SeoKeywordSectionProps) {
  return (
    <section
      aria-labelledby={`seo-topics-${seo.key}`}
      className="border-t border-[#E1E6E2] bg-[#EFF2F0] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#0F5C4D]">
              Service Index · Coimbatore
            </p>
            <h2
              id={`seo-topics-${seo.key}`}
              className="mt-2 font-display text-2xl font-bold tracking-[-0.02em] text-[#121816]"
            >
              {seo.sectionHeading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#52605B]">
              {seo.sectionIntro}
            </p>

            {/* Primary & secondary focus keywords as clean unboxed typographic index */}
            <p className="mt-5 border-t border-[#CBD3CE] pt-4 text-xs leading-6 text-[#52605B]">
              <strong className="font-semibold text-[#121816]">Focus:</strong>{' '}
              {seo.primaryKeyword}
              <span aria-hidden="true"> · </span>
              {seo.secondaryKeywords.join(' · ')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:col-span-7">
            {seo.topics.map((topic) => (
              <Link
                key={topic.label}
                to={topic.to}
                className="group flex items-start justify-between gap-3 border-b border-[#CBD3CE] pb-3.5 transition-colors hover:border-[#0F5C4D]"
              >
                <div>
                  <h3 className="font-display text-sm font-semibold text-[#121816] group-hover:text-[#0F5C4D] transition-colors">
                    {topic.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#52605B]">{topic.note}</p>
                </div>
                <ArrowUpRight
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#6D7B76] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F5C4D]"
                  strokeWidth={1.75}
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

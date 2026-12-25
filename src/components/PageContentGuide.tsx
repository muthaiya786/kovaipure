import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import type { PageEditorialGuide } from '../data/seoContentData';
import { ROUTES } from '../data/seoConfig';

interface PageContentGuideProps {
  guide: PageEditorialGuide;
  ctaTo?: string;
}

export function PageContentGuide({ guide, ctaTo = ROUTES.contact }: PageContentGuideProps) {
  return (
    <section className="border-t border-[#E1E6E2] bg-[#F7F8F7] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6 space-y-16">
        {/* Intro Header */}
        <div data-aos="fade-up" className="max-w-3xl">
          <p className="text-sm font-medium text-[#0F5C4D]">{guide.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#121816] sm:text-4xl">
            {guide.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#52605B] sm:text-base">
            {guide.intro}
          </p>
        </div>

        {/* Informational Intent Block */}
        <div data-aos="fade-up">
          <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#121816]">
            {guide.infoHeading}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {guide.infoBlocks.map((block) => (
              <article
                key={block.subheading}
                className="flex flex-col border-t border-[#CBD3CE] pt-6"
              >
                <h3 className="font-display text-lg font-semibold leading-snug text-[#121816]">
                  {block.subheading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#52605B]">
                  {block.body}
                </p>
                {block.bullets && block.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#121816]">
                    {block.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F5C4D]"
                          strokeWidth={2}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* Commercial Investigation Comparison Table */}
        <div
          data-aos="fade-up"
          className="rounded-lg border border-[#E1E6E2] bg-white p-6 lg:p-8"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#121816]">
              {guide.commercialHeading}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52605B]">
              {guide.commercialIntro}
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-y border-[#E1E6E2] text-xs font-semibold text-[#52605B]">
                  <th className="py-3.5 pr-4">{guide.comparisonHeaders[0]}</th>
                  <th className="py-3.5 px-4">{guide.comparisonHeaders[1]}</th>
                  <th className="py-3.5 px-4">{guide.comparisonHeaders[2]}</th>
                  <th className="py-3.5 pl-4 text-[#0F5C4D]">{guide.comparisonHeaders[3]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E1E6E2]">
                {guide.comparisonRows.map((row) => (
                  <tr key={row.feature} className="transition-colors hover:bg-[#F7F8F7]">
                    <td className="py-4 pr-4 font-display font-semibold text-[#121816]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-4 text-[#52605B]">{row.optionA}</td>
                    <td className="py-4 px-4 text-[#52605B]">{row.optionB}</td>
                    <td className="py-4 pl-4 font-medium text-[#121816]">{row.kovaiPure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transactional Checklist & Direct Action */}
        <div
          data-aos="fade-up"
          className="grid grid-cols-1 gap-8 border-t border-[#E1E6E2] pt-10 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-[#121816]">
              {guide.transactionalHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52605B] sm:text-base">
              {guide.transactionalIntro}
            </p>
            <Link
              to={ctaTo}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#0F5C4D] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0B463B] whitespace-nowrap"
            >
              {guide.ctaLabel}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="rounded-lg border border-[#E1E6E2] bg-white p-6 lg:col-span-7">
            <h3 className="font-display text-base font-semibold text-[#121816]">
              {guide.checklistTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#52605B]">
              {guide.checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C4D]"
                    strokeWidth={2}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

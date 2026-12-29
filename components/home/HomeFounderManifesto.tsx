import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import {
  FOUNDER_MANIFESTO,
  HOMEPAGE_RELATED_PRODUCTS,
} from '@/lib/homeShowcase';
import { isRouteInPlanning } from '@/lib/navigation';

export function HomeFounderManifesto() {
  return (
    <section
      aria-label="About CHORD AI"
      data-testid="band-founder-manifesto"
      className="border-b border-[#ECECEF] pb-16 sm:pb-20 lg:pb-24"
    >
      {/* Editorial Two-Column Manifesto */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-xs text-[#6E6E73] lg:flex-col lg:gap-y-1.5">
            <span className="font-medium text-[#0D0D0D]">
              {FOUNDER_MANIFESTO.author}
            </span>
            <time className="tabular-nums text-[#6E6E73]">
              {FOUNDER_MANIFESTO.date}
            </time>
          </div>
        </div>

        <div className="lg:col-span-9">
          <div className="max-w-[64ch] space-y-5 font-serif text-[1.1875rem] font-normal leading-[1.68] tracking-[-0.01em] text-[#111113] sm:text-[1.3125rem] lg:text-[1.375rem]">
            {FOUNDER_MANIFESTO.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="pt-1 italic text-[#0D0D0D]">
              {FOUNDER_MANIFESTO.closing}
            </p>
          </div>
        </div>
      </div>

      {/* Related Products Hairline Strip */}
      <div
        aria-label="Related Products"
        data-testid="homepage-related-products"
        className="mt-12 border-t border-[#ECECEF] pt-8 sm:mt-14 sm:pt-9"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-3">
            <h2 className="font-sans text-xs font-medium text-[#6E6E73]">
              Related Products
            </h2>
          </div>

          <ul className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:col-span-9 lg:gap-x-8">
            {HOMEPAGE_RELATED_PRODUCTS.map((product) => {
              const isPlanned =
                product.status === 'in-planning' ||
                !product.href ||
                isRouteInPlanning(product.href);

              if (isPlanned) {
                return (
                  <li key={product.id}>
                    <div
                      aria-disabled="true"
                      className="cursor-default select-none"
                    >
                      <span className="block font-sans text-[1.0625rem] font-medium leading-snug tracking-[-0.015em] text-[#9A9AA2]">
                        {product.name}
                      </span>
                      <span className="mt-1 block font-sans text-xs text-[#A1A1AA]">
                        In Planning
                      </span>
                    </div>
                  </li>
                );
              }

              return (
                <li key={product.id}>
                  <Link
                    href={product.href!}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D0D0D]"
                  >
                    <span className="inline-flex items-center gap-1 font-sans text-[1.0625rem] font-medium leading-snug tracking-[-0.015em] text-[#0D0D0D] transition-opacity duration-150 group-hover:opacity-65">
                      <span>{product.name}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#6E6E73] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D0D0D]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-1 block font-sans text-xs text-[#6E6E73]">
                      {product.subtitle}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

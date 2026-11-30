import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
  compact?: boolean;
}

export function PageHero({
  badge,
  title,
  subtitle,
  breadcrumbs,
  image,
  imageAlt = "NavSafe maritime classification operations",
  compact = false,
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-[#0f2744] text-white print:hidden ${
        compact ? "py-12 md:py-14" : "py-16 md:py-24"
      }`}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            className="object-cover object-center opacity-35"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0f2744]/95 via-[#0f2744]/85 to-[#0f2744]/60"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300"
        >
          {breadcrumbs.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#93c5fd]" />}
              {item.href ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#93c5fd]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#93c5fd]">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          {badge && (
            <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#93c5fd]">
              {badge}
            </p>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[44px]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-1 bg-[#1b4d89]"
        aria-hidden="true"
      />
    </section>
  );
}

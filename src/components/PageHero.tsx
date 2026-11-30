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
      className={`relative overflow-hidden bg-[#062B40] text-white print:hidden ${
        compact ? "py-12 md:py-14" : "py-16 md:py-20"
      }`}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            className="object-cover object-center opacity-40"
            sizes="100vw"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#062B40]/95 via-[#062B40]/85 to-[#062B40]/55"
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300"
        >
          {breadcrumbs.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#F2C46D]" />}
              {item.href ? (
                <Link
                  href={item.href}
                  className="transition-colors hover:text-[#F2C46D]"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#F2C46D]">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="max-w-3xl">
          {badge && (
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-[2px] w-5 bg-[#F2C46D]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C46D]">
                {badge}
              </p>
            </div>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            {title}
          </h1>
          <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>

      <div
        className="absolute inset-x-0 bottom-0 h-1 bg-[#B88628]"
        aria-hidden="true"
      />
    </section>
  );
}

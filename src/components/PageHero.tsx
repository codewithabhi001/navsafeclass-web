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
        compact ? "pb-16 pt-10 md:pb-20 md:pt-12" : "pb-20 pt-14 md:pb-24 md:pt-18"
      }`}
    >
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            preload
            className="object-cover object-center opacity-45"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(108deg, #062B40 0%, rgba(6, 43, 64, 0.94) 52%, rgba(6, 43, 64, 0.55) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-3.5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300"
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
              <span className="h-[2px] w-5 rounded-full bg-[#F2C46D]" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F2C46D]">
                {badge}
              </p>
            </div>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Matching Curved Bottom Contour */}
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-9 w-full sm:h-12"
      >
        <path
          d="M0,10 Q380,52 720,46 T1440,14 L1440,56 L0,56 Z"
          fill="#0D4D56"
          fillOpacity="0.9"
        />
        <path
          d="M0,28 Q380,54 720,48 T1440,24"
          fill="none"
          stroke="#F2C46D"
          strokeWidth="2"
        />
        <path
          d="M0,32 Q380,56 720,50 T1440,28 L1440,56 L0,56 Z"
          fill="#F8F9FA"
        />
      </svg>
    </section>
  );
}

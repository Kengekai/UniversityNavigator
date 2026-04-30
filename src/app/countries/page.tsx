import Link from "next/link";
import { countries } from "@/data/countries";
import { universities } from "@/data/universities";
import { TagPill } from "@/components/ui/TagPill";

export default function CountriesPage() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Countries overview
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          Compare regions that work well for Kazakhstan and Central Asia
          applicants. Each country page highlights recommended majors, key
          strengths, and linked universities.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {countries.map((country) => {
          const uniCount = universities.filter(
            (u) => u.countrySlug === country.slug,
          ).length;
          return (
            <Link
              key={country.slug}
              href={`/country/${country.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-left shadow-sm shadow-zinc-900/5 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md hover:shadow-sky-200/60 dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:hover:border-sky-500/70 dark:hover:shadow-sky-900/60"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {country.name}
                  </h2>
                  <TagPill tone="muted">{country.region}</TagPill>
                </div>
                <p className="line-clamp-3 text-xs text-zinc-600 dark:text-zinc-300">
                  {country.summary}
                </p>
              </div>
              <div className="mt-3 space-y-2">
                <div className="flex flex-wrap gap-1.5">
                  {country.recommendedMajors.map((m) => (
                    <TagPill key={m}>{m}</TagPill>
                  ))}
                </div>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  {uniCount > 0
                    ? `${uniCount} linked universit${uniCount === 1 ? "y" : "ies"}`
                    : "Universities coming soon"}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-sky-700 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:text-sky-300 dark:group-hover:text-sky-200">
                <span>Open country guide</span>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}


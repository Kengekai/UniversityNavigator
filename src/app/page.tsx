import Link from "next/link";
import { countries } from "@/data/countries";
import { universities } from "@/data/universities";
import { GlossaryAutoLink } from "@/components/ui/GlossaryAutoLink";
import { TagPill } from "@/components/ui/TagPill";

export default function Home() {
  const featuredCountries = countries;
  const sampleUnis = universities.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-zinc-200/70 bg-white/80 px-6 py-8 shadow-sm shadow-zinc-900/5 ring-1 ring-white/40 backdrop-blur-sm dark:border-zinc-800/70 dark:bg-zinc-950/70 dark:ring-zinc-900/40 sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),transparent_55%),radial-gradient(circle_at_bottom,_rgba(167,139,250,0.15),transparent_55%)]" />
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-600 dark:text-sky-300">
              University Navigator
            </p>
            <h1 className="max-w-xl text-balance text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
              Start with a country → pick a university → check scholarships → run
              recommender.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              Asia often gives stronger teaching and better scholarship chances
              than typical US and European options. US tuition is expensive and
              grants for internationals are rare; continental Europe can be
              cheaper but teaching quality is uneven and language barriers are
              real. This navigator focuses on high‑quality options in{" "}
              <GlossaryAutoLink text="Hong Kong, Korea, Japan, China, Singapore, UAE, Qatar, and Saudi Arabia." />{" "}
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link
                href="/countries"
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-50 shadow-sm shadow-zinc-900/40 transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Explore countries
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="/recommend"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white/80 px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm transition hover:border-zinc-400 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-50 dark:hover:border-zinc-500 dark:hover:bg-zinc-900"
              >
                Run recommender
              </Link>
            </div>
          </div>
          <div className="mt-4 flex w-full max-w-xs flex-col gap-3 rounded-2xl border border-sky-100 bg-sky-50/80 p-4 text-xs text-sky-900 shadow-sm shadow-sky-200/80 dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-100">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-700 dark:text-sky-300">
              How to use this
            </p>
            <ol className="space-y-2">
              <li>
                <span className="font-semibold">1.</span> Pick a{" "}
                <span className="font-semibold">country</span> that fits your
                major and language comfort.
              </li>
              <li>
                <span className="font-semibold">2.</span> Open{" "}
                <span className="font-semibold">university pages</span> to see
                tiers, admissions styles, and{" "}
                <GlossaryAutoLink text="scholarship" /> tables.
              </li>
              <li>
                <span className="font-semibold">3.</span> Check the{" "}
                <span className="font-semibold">Sources &amp; verification</span>{" "}
                panel and confirm details on official sites.
              </li>
              <li>
                <span className="font-semibold">4.</span> Use the{" "}
                <Link
                  href="/recommend"
                  className="font-semibold text-sky-700 underline decoration-dotted underline-offset-2 dark:text-sky-300"
                >
                  recommender
                </Link>{" "}
                to rank options based on your GPA, SAT, olympiads, and
                extracurriculars.
              </li>
            </ol>
            <p className="text-[11px] text-sky-800/80 dark:text-sky-200/80">
              Always verify final{" "}
              <GlossaryAutoLink text="requirements, acceptance fees, and deadlines" />{" "}
              using the official{" "}
              <GlossaryAutoLink text="CDS (Common Data Set)" /> or admissions
              pages.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Countries in focus
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Start with a country to see which majors it is strongest for and
              which universities make sense for a Kazakhstan / Central Asia
              profile.
            </p>
          </div>
          <Link
            href="/countries"
            className="text-sm font-medium text-sky-700 underline decoration-dotted underline-offset-2 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200"
          >
            View all countries →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredCountries.map((country) => (
            <Link
              key={country.slug}
              href={`/country/${country.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-left shadow-sm shadow-zinc-900/5 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-md hover:shadow-sky-200/60 dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:hover:border-sky-500/70 dark:hover:shadow-sky-900/60"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-sky-100/80 via-transparent to-transparent dark:from-sky-900/60" />
              </div>
              <div className="relative space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                    {country.name}
                  </h3>
                  <TagPill tone="muted">{country.region}</TagPill>
                </div>
                <p className="line-clamp-3 text-xs text-zinc-600 dark:text-zinc-300">
                  {country.summary}
                </p>
              </div>
              <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {country.recommendedMajors.map((major) => (
                    <TagPill key={major} tone="primary">
                      {major}
                    </TagPill>
                  ))}
                </div>
                <span className="text-[11px] font-medium text-sky-700 group-hover:translate-x-0.5 group-hover:text-sky-600 dark:text-sky-300 dark:group-hover:text-sky-200">
                  Open guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {sampleUnis.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Example universities
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Click through to see tiers,{" "}
                <GlossaryAutoLink text="holistic or scholastic admissions" />{" "}
                styles, and scholarship tables.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sampleUnis.map((uni) => (
              <Link
                key={uni.slug}
                href={`/uni/${uni.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-left shadow-sm shadow-zinc-900/5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-200/60 dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:hover:border-indigo-500/70 dark:hover:shadow-indigo-900/60"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                      {uni.name}
                    </h3>
                    <TagPill tone="muted">{uni.tier}</TagPill>
                  </div>
                  <p className="line-clamp-3 text-xs text-zinc-600 dark:text-zinc-300">
                    {uni.overview}
                  </p>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {uni.recommendedMajors.slice(0, 2).map((m) => (
                      <TagPill key={m}>{m}</TagPill>
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-indigo-700 group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:text-indigo-300 dark:group-hover:text-indigo-200">
                    View details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-amber-100 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 shadow-sm shadow-amber-200/60 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
        <p>
          <span className="font-semibold">Disclaimer:</span> This tool is a
          planning aid, not an official source. Always double‑check{" "}
          <GlossaryAutoLink text="requirements, acceptance fees, full ride / full tuition conditions, and deadlines" />{" "}
          using each university&apos;s website and latest{" "}
          <GlossaryAutoLink text="CDS (Common Data Set)" /> or equivalent
          statistics.
        </p>
      </section>
    </div>
  );
}


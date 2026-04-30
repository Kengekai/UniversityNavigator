import { notFound } from "next/navigation";
import { countries, countriesBySlug } from "@/data/countries";
import { universities } from "@/data/universities";
import { GlossaryAutoLink } from "@/components/ui/GlossaryAutoLink";
import { TagPill } from "@/components/ui/TagPill";
import { VerificationBadge } from "@/components/ui/VerificationBadge";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

export default async function CountryPage({ params }: Props) {
  const { slug } = await params;
  const country = countriesBySlug.get(slug);
  if (!country) {
    notFound();
  }

  const countryUnis = universities.filter(
    (u) => u.countrySlug === country.slug,
  );

  const getNextDeadline = (u: (typeof countryUnis)[number]) => {
    if (u.deadlineUnknown || u.deadlines.length === 0) return null;
    return u.deadlines[0];
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <TagPill tone="muted">{country.region}</TagPill>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Studying in {country.name}
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          <GlossaryAutoLink text={country.summary} />
        </p>
      </header>

      {country.overviewBlocks && country.overviewBlocks.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Overview
          </h2>
          <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {country.overviewBlocks.map((block) => (
              <p key={block}>
                <GlossaryAutoLink text={block} />
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Recommended for majors
        </h2>
        <p className="text-xs text-zinc-600 dark:text-zinc-300">
          These majors tend to benefit most from this country&apos;s teaching
          quality, internship ecosystem, and scholarship patterns.
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {country.recommendedMajors.map((major) => (
            <TagPill key={major}>{major}</TagPill>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
        <div className="space-y-4 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Key points
          </h2>
          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {country.keyPoints.map((point) => (
              <li key={point}>
                <GlossaryAutoLink text={point} />
              </li>
            ))}
          </ul>

          {country.languageEnvironment && country.languageEnvironment.length > 0 && (
            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                Language environment
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {country.languageEnvironment.map((line) => (
                  <li key={line}>
                    <GlossaryAutoLink text={line} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {country.applicationCulture && country.applicationCulture.length > 0 && (
            <div className="pt-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                Application culture
              </h3>
              <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {country.applicationCulture.map((line) => (
                  <li key={line}>
                    <GlossaryAutoLink text={line} />
                  </li>
                ))}
              </ul>
            </div>
          )}

          {country.typicalOpportunities &&
            country.typicalOpportunities.length > 0 && (
              <div className="pt-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Typical opportunities
                </h3>
                <ul className="mt-2 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {country.typicalOpportunities.map((line) => (
                    <li key={line}>
                      <GlossaryAutoLink text={line} />
                    </li>
                  ))}
                </ul>
              </div>
            )}
        </div>

        <div className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Notes for Kazakhstan / Central Asia applicants
          </h2>
          <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {country.notesForCentralAsia.map((note) => (
              <li key={note}>
                <GlossaryAutoLink text={note} />
              </li>
            ))}
          </ul>
          {country.verificationNotes.length > 0 && (
            <div className="mt-3 space-y-2 rounded-xl bg-amber-50/80 p-3 text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Verification notes
                </span>
              </div>
              <ul className="space-y-1.5">
                {country.verificationNotes.map((note) => (
                  <li
                    key={note.text}
                    className="flex items-start gap-1.5 text-[11px]"
                  >
                    <VerificationBadge status={note.status} className="mt-[2px]" />
                    <span>{note.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Universities in {country.name}
            </h2>
            <p className="text-xs text-zinc-600 dark:text-zinc-300">
              Click a university to see admissions style, scholarships,
              acceptance fee and deadlines, plus notes for Central Asia profiles.
            </p>
          </div>
        </div>

        {countryUnis.length === 0 ? (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Universities for this country are being added. In the meantime you
            can still use the recommender to explore options.
          </p>
        ) : (
          <div className="overflow-hidden rounded-xl border border-zinc-100/80 dark:border-zinc-800/80">
            <table className="min-w-full border-collapse text-left text-xs">
              <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:bg-zinc-900/60 dark:text-zinc-400">
                <tr>
                  <th className="px-3 py-2 font-medium">University</th>
                  <th className="px-3 py-2 font-medium">Tier</th>
                  <th className="px-3 py-2 font-medium">Admissions</th>
                  <th className="px-3 py-2 font-medium">Next deadline</th>
                  <th className="px-3 py-2 font-medium">Scholarships</th>
                  <th className="px-3 py-2 font-medium">Majors</th>
                </tr>
              </thead>
              <tbody>
                {countryUnis.map((u, idx) => (
                  <tr
                    key={u.slug}
                    className={
                      idx % 2 === 0
                        ? "bg-white/80 dark:bg-zinc-950/60"
                        : "bg-zinc-50/80 dark:bg-zinc-900/40"
                    }
                  >
                    <td className="px-3 py-2">
                      <a
                        href={`/uni/${u.slug}`}
                        className="text-xs font-medium text-sky-700 underline decoration-dotted underline-offset-2 hover:text-sky-600 dark:text-sky-300 dark:hover:text-sky-200"
                      >
                        {u.name}
                      </a>
                    </td>
                    <td className="px-3 py-2">
                      <TagPill tone="muted">{u.tier}</TagPill>
                    </td>
                    <td className="px-3 py-2">
                      <TagPill tone="primary">{u.admissionsStyle}</TagPill>
                    </td>
                    <td className="px-3 py-2">
                      {getNextDeadline(u) ? (
                        <div className="flex flex-col gap-1">
                          <span className="text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
                            {getNextDeadline(u)!.label}
                          </span>
                          <span className="text-[11px] text-zinc-600 dark:text-zinc-400">
                            {getNextDeadline(u)!.dateDisplay}
                          </span>
                          <VerificationBadge
                            status={getNextDeadline(u)!.verificationStatus}
                          />
                        </div>
                      ) : (
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          Deadline unknown
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-2 text-[11px] text-zinc-600 dark:text-zinc-300">
                      {u.scholarships.length === 0
                        ? "Check university page"
                        : `${u.scholarships.length} scheme${
                            u.scholarships.length === 1 ? "" : "s"
                          }`}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1.5">
                        {u.recommendedMajors.slice(0, 3).map((m) => (
                          <TagPill key={m}>{m}</TagPill>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}


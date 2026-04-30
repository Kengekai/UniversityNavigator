import { notFound } from "next/navigation";
import { universities, universitiesBySlug } from "@/data/universities";
import { countriesBySlug } from "@/data/countries";
import { GlossaryAutoLink } from "@/components/ui/GlossaryAutoLink";
import { TagPill } from "@/components/ui/TagPill";
import { VerificationBadge } from "@/components/ui/VerificationBadge";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export default async function UniversityPage({ params }: Props) {
  const { slug } = await params;
  const uni = universitiesBySlug.get(slug);
  if (!uni) {
    notFound();
  }
  const country = countriesBySlug.get(uni.countrySlug);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          {country && <TagPill tone="muted">{country.name}</TagPill>}
          <TagPill tone="primary">{uni.tier}</TagPill>
          <TagPill>{uni.admissionsStyle}</TagPill>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {uni.name}
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          <GlossaryAutoLink text={uni.overview} />
        </p>
      </header>

      {uni.overviewBlocks && uni.overviewBlocks.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Overview
          </h2>
          <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            {uni.overviewBlocks.map((block) => (
              <p key={block}>
                <GlossaryAutoLink text={block} />
              </p>
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
        <div className="space-y-4 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Admissions style &amp; employer reputation
          </h2>
          <div className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
            <p>
              <span className="font-medium">Employer reputation:</span>{" "}
              <GlossaryAutoLink text={uni.employerReputationNote} />
            </p>
            <p>
              <span className="font-medium">Admissions style:</span>{" "}
              <GlossaryAutoLink
                text={`${uni.admissionsStyle} admissions with ${
                  uni.languageOfInstruction
                }`}
              />
            </p>
            {uni.keyPoints.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {uni.keyPoints.map((point) => (
                  <li key={point}>
                    <GlossaryAutoLink text={point} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Recommended majors &amp; tags
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {uni.recommendedMajors.map((m) => (
              <TagPill key={m}>{m}</TagPill>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {uni.tags.map((tag) => (
              <TagPill key={tag} tone="muted">
                {tag}
              </TagPill>
            ))}
          </div>
          <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
            Use these tags in the global search bar to find similar options.
          </p>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.2fr)]">
        <div className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Scholarship conditions
            </h2>
            <VerificationBadge status="needs-check" />
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-300">
            Thresholds below summarise common patterns reported by applicants or
            university materials. Treat them as guidance only and{" "}
            <span className="font-semibold">
              always confirm using official scholarship pages.
            </span>
          </p>
          {uni.scholarships.length === 0 ? (
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
              Specific scholarship cut‑offs are not listed yet. Check the
              university&apos;s admissions site for current schemes.
            </p>
          ) : (
            <div className="overflow-hidden rounded-xl border border-zinc-100/80 dark:border-zinc-800/80">
              <table className="min-w-full border-collapse text-left text-xs">
                <thead className="bg-zinc-50/80 text-[11px] uppercase tracking-[0.16em] text-zinc-500 dark:bg-zinc-900/60 dark:text-zinc-400">
                  <tr>
                    <th className="px-3 py-2 font-medium">Level</th>
                    <th className="px-3 py-2 font-medium">Example conditions</th>
                    <th className="px-3 py-2 font-medium">Verification</th>
                  </tr>
                </thead>
                <tbody>
                  {uni.scholarships.map((s, idx) => (
                    <tr
                      key={s.id}
                      className={
                        idx % 2 === 0
                          ? "bg-white/80 dark:bg-zinc-950/60"
                          : "bg-zinc-50/80 dark:bg-zinc-900/40"
                      }
                    >
                      <td className="px-3 py-2 text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                        {s.label}
                      </td>
                      <td className="px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300">
                        <GlossaryAutoLink text={s.description} />
                      </td>
                      <td className="px-3 py-2 text-xs">
                        <VerificationBadge status={s.verificationStatus} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {uni.scholarshipNotes && uni.scholarshipNotes.length > 0 && (
            <div className="mt-3 space-y-2 rounded-xl bg-zinc-50/90 p-3 text-[11px] text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200">
              {uni.scholarshipNotes.map((note) => (
                <p key={note.text}>
                  <VerificationBadge status={note.status} className="mr-1.5" />
                  {note.text}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3">
          {uni.acceptanceFee && (
            <div className="rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
              <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                Acceptance fee
              </h2>
              <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-300">
                <GlossaryAutoLink text={uni.acceptanceFee.note} />
              </p>
              {uni.acceptanceFee.amountDisplay && (
                <p className="mt-2 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                  Estimated range: {uni.acceptanceFee.amountDisplay}
                </p>
              )}
              <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                If the acceptance fee is not explicitly clear in unofficial sources,
                rely only on the official offer letter / admissions portal.{" "}
                <VerificationBadge status={uni.acceptanceFee.status} />
              </p>
            </div>
          )}

          <div className="rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Deadlines
            </h2>
            {uni.deadlineUnknown || uni.deadlines.length === 0 ? (
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Deadline unknown. Use the admissions site for the latest dates.
              </p>
            ) : (
              <ul className="mt-2 space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                {uni.deadlines.map((d) => (
                  <li key={d.id} className="flex items-start gap-2">
                    <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <div>
                      <p className="font-medium">{d.label}</p>
                      <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                        {d.dateDisplay}
                      </p>
                      <VerificationBadge
                        status={d.verificationStatus}
                        className="mt-1"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {uni.documentsDeadline && (
              <div className="mt-3 rounded-xl bg-zinc-50/90 p-3 text-xs text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
                  Documents deadline
                </p>
                <p className="mt-1 text-xs font-medium">{uni.documentsDeadline.label}</p>
                <p className="text-[11px] text-zinc-600 dark:text-zinc-400">
                  {uni.documentsDeadline.dateDisplay}
                </p>
                <VerificationBadge
                  status={uni.documentsDeadline.verificationStatus}
                  className="mt-2"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {uni.strengths && uni.strengths.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Strengths
          </h2>
          <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
            {uni.strengths.map((s) => (
              <li key={s}>
                <GlossaryAutoLink text={s} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1.3fr)]">
        <div className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Notes for Kazakhstan / Central Asia applicants
          </h2>
          {uni.notesForCentralAsia.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Specific notes for this university will be added. For now, follow
              the general guidance on the country page and scholarship table.
            </p>
          ) : (
            <ul className="mt-1 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {uni.notesForCentralAsia.map((note) => (
                <li key={note}>
                  <GlossaryAutoLink text={note} />
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-xs shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Sources &amp; verification
            </h2>
            <VerificationBadge status="needs-check" />
          </div>
          <p className="text-[11px] text-zinc-600 dark:text-zinc-300">
            Use these links as starting points only. For final decisions, rely
            on official admissions websites, scholarship regulations, and
            Common Data Set (CDS) style statistics when available.
          </p>
          <ul className="mt-2 space-y-1.5">
            {uni.sources.map((src) => (
              <li key={src.label} className="flex items-start gap-2">
                <VerificationBadge status={src.verificationStatus} />
                <div>
                  <p className="text-[11px] font-medium text-zinc-900 dark:text-zinc-50">
                    {src.url ? (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noreferrer"
                        className="underline decoration-dotted underline-offset-2 hover:text-sky-700 dark:hover:text-sky-300"
                      >
                        {src.label}
                      </a>
                    ) : (
                      src.label
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          {uni.verificationNotes.length > 0 && (
            <div className="mt-3 space-y-1.5 rounded-xl bg-zinc-50/90 p-3 text-[11px] text-zinc-700 dark:bg-zinc-900/60 dark:text-zinc-200">
              {uni.verificationNotes.map((note) => (
                <p key={note.text}>
                  <VerificationBadge status={note.status} className="mr-1.5" />
                  {note.text}
                </p>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-amber-100 bg-amber-50/70 px-4 py-3 text-xs text-amber-900 shadow-sm shadow-amber-200/60 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
        <p>
          <span className="font-semibold">Disclaimer:</span> This page
          simplifies complex admissions and scholarship rules. For any real
          application or scholarship decision, always verify conditions,
          acceptance fees, and deadlines using the official university website and
          latest documents.
        </p>
      </section>
    </div>
  );
}


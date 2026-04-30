import Link from "next/link";
import { glossaryTerms } from "@/data/glossary";
import { GlossaryAutoLink } from "@/components/ui/GlossaryAutoLink";

export default function GlossaryPage() {
  const sorted = [...glossaryTerms].sort((a, b) =>
    a.term.localeCompare(b.term),
  );

  const formatTerm = (value: string) =>
    value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Glossary
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          Click a term to see a student‑friendly explanation. These definitions
          are intentionally practical, focused on how policies affect real
          applicants from Kazakhstan and Central Asia.
        </p>
      </header>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((term) => (
          <Link
            key={term.slug}
            href={`/glossary/${term.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-left text-sm shadow-sm shadow-zinc-900/5 transition hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md hover:shadow-indigo-200/60 dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:hover:border-indigo-500/70 dark:hover:shadow-indigo-900/60"
          >
            <div className="space-y-1.5">
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                {formatTerm(term.term)}
              </h2>
              <p className="line-clamp-3 text-xs text-zinc-600 dark:text-zinc-300">
                <GlossaryAutoLink text={term.shortDefinition} />
              </p>
            </div>
            <span className="mt-3 text-[11px] font-medium text-indigo-700 group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:text-indigo-300 dark:group-hover:text-indigo-200">
              View definition →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}


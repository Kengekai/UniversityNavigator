import { notFound } from "next/navigation";
import { glossaryTerms } from "@/data/glossary";
import { GlossaryAutoLink } from "@/components/ui/GlossaryAutoLink";

interface Props {
  params: Promise<{ term: string }>;
}

export function generateStaticParams() {
  return glossaryTerms.map((t) => ({ term: t.slug }));
}

export default async function GlossaryTermPage({ params }: Props) {
  const { term: termSlug } = await params;
  const term = glossaryTerms.find((t) => t.slug === termSlug);
  if (!term) {
    notFound();
  }

  const formatTerm = (value: string) =>
    value.length > 0 ? value[0].toUpperCase() + value.slice(1) : value;

  const related = glossaryTerms.filter((t) =>
    term.relatedSlugs.includes(t.slug),
  );

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
          Glossary term
        </p>
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {formatTerm(term.term)}
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          <GlossaryAutoLink text={term.shortDefinition} />
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
        <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          What this means for your applications
        </h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          <GlossaryAutoLink text={term.detailedDefinition} />
        </p>
      </section>

      {related.length > 0 && (
        <section className="space-y-3 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80">
          <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Related terms
          </h2>
          <div className="flex flex-wrap gap-2 text-sm">
            {related.map((r) => (
              <a
                key={r.slug}
                href={`/glossary/${r.slug}`}
                className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-800 shadow-sm transition hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
              >
                {formatTerm(r.term)}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}


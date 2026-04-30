"use client";

import Link from "next/link";
import { glossaryTerms } from "@/data/glossary";

interface Props {
  text: string;
  className?: string;
}

const terms = glossaryTerms.map((t) => ({
  phrase: t.term,
  slug: t.slug,
}));

const glossaryRegex =
  terms.length > 0
    ? new RegExp(
        `\\b(${terms
          .map((t) => escapeRegExp(t.phrase))
          .sort((a, b) => b.length - a.length)
          .join("|")})\\b`,
        "gi",
      )
    : null;

export function GlossaryAutoLink({ text, className }: Props) {
  if (!glossaryRegex) {
    return <span className={className}>{text}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;

  const str = text;
  const matches = str.matchAll(glossaryRegex);

  for (const match of matches) {
    if (!match.index) continue;
    const matchIndex = match.index;
    const matchText = match[0];

    if (matchIndex > lastIndex) {
      parts.push(str.slice(lastIndex, matchIndex));
    }

    const lower = matchText.toLowerCase();
    const term = terms.find((t) => t.phrase.toLowerCase() === lower);

    if (term) {
      parts.push(
        <Link
          key={`${term.slug}-${matchIndex}`}
          href={`/glossary/${term.slug}`}
          className="underline decoration-dotted underline-offset-2 transition hover:text-indigo-600 hover:decoration-indigo-400 dark:hover:text-indigo-300"
        >
          {matchText}
        </Link>,
      );
    } else {
      parts.push(matchText);
    }

    lastIndex = matchIndex + matchText.length;
  }

  if (lastIndex < str.length) {
    parts.push(str.slice(lastIndex));
  }

  return <span className={className}>{parts}</span>;
}

function escapeRegExp(input: string) {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}


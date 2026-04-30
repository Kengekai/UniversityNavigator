"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { countries } from "@/data/countries";
import { universities } from "@/data/universities";

type SearchResultType = "country" | "university";

interface SearchResult {
  type: SearchResultType;
  slug: string;
  title: string;
  subtitle: string;
  tags: string[];
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/countries", label: "Countries" },
  { href: "/glossary", label: "Glossary" },
  { href: "/recommend", label: "Recommender" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const searchResults = useMemo<SearchResult[]>(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    const countryMatches: SearchResult[] = countries
      .filter((c) => c.name.toLowerCase().includes(q) || c.slug.includes(q))
      .map((c) => ({
        type: "country" as const,
        slug: c.slug,
        title: c.name,
        subtitle: c.summary,
        tags: c.recommendedMajors,
      }));

    const uniMatches: SearchResult[] = universities
      .filter(
        (u) =>
          u.name.toLowerCase().includes(q) ||
          u.slug.includes(q) ||
          u.countrySlug.toLowerCase().includes(q) ||
          u.tags.some((t) => t.toLowerCase().includes(q)),
      )
      .map((u) => ({
        type: "university" as const,
        slug: u.slug,
        title: u.name,
        subtitle: countries.find((c) => c.slug === u.countrySlug)?.name ?? "",
        tags: u.tags,
      }));

    return [...countryMatches, ...uniMatches].slice(0, 8);
  }, [query]);

  const handleSelect = (result: SearchResult) => {
    setQuery("");
    setIsFocused(false);
    if (result.type === "country") {
      router.push(`/country/${result.slug}`);
    } else {
      router.push(`/uni/${result.slug}`);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/80 backdrop-blur-md dark:border-zinc-800/70 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold tracking-tight text-zinc-900 transition hover:bg-zinc-100 dark:text-zinc-50 dark:hover:bg-zinc-900"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 via-cyan-500 to-emerald-400 text-xs font-bold text-white shadow-sm">
            UN
          </span>
          <span className="hidden sm:inline">University Navigator</span>
          <span className="inline sm:hidden">Navigator</span>
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-medium text-zinc-700 dark:text-zinc-300 sm:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3 py-1 transition ${
                  active
                    ? "bg-zinc-900 text-zinc-50 shadow-sm dark:bg-zinc-50 dark:text-zinc-950"
                    : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex flex-1 items-center justify-end gap-2">
          <div className="relative hidden max-w-xs flex-1 sm:block">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => {
                setTimeout(() => setIsFocused(false), 120);
              }}
              placeholder="Search by university, country, tier, major..."
              className="w-full rounded-full border border-zinc-200/80 bg-white/80 px-3 py-1.5 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-indigo-400 focus:bg-white focus:ring-2 focus:ring-indigo-300/60 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:hover:border-zinc-700 dark:focus:border-indigo-400 dark:focus:bg-zinc-950"
            />
            {isFocused && query && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 mt-1 rounded-2xl border border-zinc-200/80 bg-white/95 p-1 text-xs shadow-lg shadow-zinc-900/5 backdrop-blur-sm dark:border-zinc-800/80 dark:bg-zinc-950/95">
                <ul className="max-h-80 space-y-0.5 overflow-y-auto">
                  {searchResults.map((r) => (
                    <li key={`${r.type}-${r.slug}`}>
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleSelect(r)}
                        className="flex w-full flex-col items-start rounded-xl px-2 py-1.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-900"
                      >
                        <span className="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-50">
                          <span>{r.title}</span>
                          <span className="rounded-full bg-zinc-100 px-1.5 py-[1px] text-[10px] font-medium uppercase tracking-wide text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">
                            {r.type === "country" ? "Country" : "University"}
                          </span>
                        </span>
                        {r.subtitle && (
                          <span className="mt-0.5 line-clamp-1 text-[11px] text-zinc-500 dark:text-zinc-400">
                            {r.subtitle}
                          </span>
                        )}
                        {r.tags.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {r.tags.slice(0, 4).map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full bg-zinc-100 px-1.5 py-[1px] text-[10px] text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = window.localStorage.getItem("aun-theme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      document.documentElement.dataset.theme = stored;
      return;
    }
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const initial = prefersDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const toggle = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      if (typeof window !== "undefined") {
        document.documentElement.dataset.theme = next;
        window.localStorage.setItem("aun-theme", next);
      }
      return next;
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light/dark mode"
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200/80 bg-white/80 text-xs text-zinc-600 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
    >
      <span className="sr-only">Toggle theme</span>
      <span className="inline dark:hidden">☾</span>
      <span className="hidden dark:inline">☼</span>
    </button>
  );
}

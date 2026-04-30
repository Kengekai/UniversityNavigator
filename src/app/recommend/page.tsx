"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { universities } from "@/data/universities";
import { countriesBySlug } from "@/data/countries";
import { TagPill } from "@/components/ui/TagPill";
import { GlossaryAutoLink } from "@/components/ui/GlossaryAutoLink";
import { VerificationBadge } from "@/components/ui/VerificationBadge";

type OlympiadLevel = "none" | "regional" | "national" | "international";
type ExtracurricularStrength = "low" | "medium" | "high";
type MajorChoice = "CS" | "Finance" | "Engineering" | "Other";
type NeedAid = "yes" | "no";
type LanguagePreference = "english-only" | "willing-local";

interface Profile {
  finalAttestatGPA: number | null;
  gpa11_12: number | null;
  satTotal: number | null;
  satMath: number | null;
  satRw: number | null;
  hasEnglishWaiver: boolean;
  externalSummativeAssessmentRaw: string;
  olympiadLevel: OlympiadLevel;
  extracurricularStrength: ExtracurricularStrength;
  major: MajorChoice;
  needAid: NeedAid;
  languagePreference: LanguagePreference;
}

interface ScoredUni {
  slug: string;
  score: number;
  reason: string;
}

const initialProfile: Profile = {
  finalAttestatGPA: null,
  gpa11_12: null,
  satTotal: null,
  satMath: null,
  satRw: null,
  hasEnglishWaiver: false,
  externalSummativeAssessmentRaw: "",
  olympiadLevel: "none",
  extracurricularStrength: "medium",
  major: "CS",
  needAid: "yes",
  languagePreference: "english-only",
};

export default function RecommendPage() {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const satValidation = useMemo(() => {
    const warnings: { total?: string; math?: string; rw?: string } = {};

    const isMultipleOf10 = (value: number) => value % 10 === 0;

    if (profile.satTotal != null) {
      if (profile.satTotal < 400 || profile.satTotal > 1600) {
        warnings.total =
          "This SAT total score cannot exist. Valid range is 400–1600.";
      } else if (!isMultipleOf10(profile.satTotal)) {
        warnings.total =
          "This SAT total score cannot exist. SAT totals are multiples of 10.";
      }
    }

    if (profile.satMath != null) {
      if (profile.satMath < 200 || profile.satMath > 800) {
        warnings.math =
          "This SAT Math score cannot exist. Valid range is 200–800.";
      } else if (!isMultipleOf10(profile.satMath)) {
        warnings.math =
          "This SAT Math score cannot exist. Section scores are multiples of 10.";
      }
    }

    if (profile.satRw != null) {
      if (profile.satRw < 200 || profile.satRw > 800) {
        warnings.rw =
          "This SAT Reading & Writing score cannot exist. Valid range is 200–800.";
      } else if (!isMultipleOf10(profile.satRw)) {
        warnings.rw =
          "This SAT Reading & Writing score cannot exist. Section scores are multiples of 10.";
      }
    }

    if (
      profile.satTotal != null &&
      profile.satMath != null &&
      profile.satRw != null &&
      !warnings.total &&
      !warnings.math &&
      !warnings.rw
    ) {
      if (profile.satMath + profile.satRw !== profile.satTotal) {
        warnings.total =
          "This SAT total does not match Math + Reading & Writing (Total must equal Math + R&W).";
      }
    }

    const safeTotal = warnings.total ? null : profile.satTotal;
    const safeMath = warnings.math ? null : profile.satMath;
    const safeRw = warnings.rw ? null : profile.satRw;

    return { warnings, safeTotal, safeMath, safeRw };
  }, [profile.satMath, profile.satRw, profile.satTotal]);

  const results = useMemo(() => {
    if (!submitted) return [];
    return rankUniversities({
      ...profile,
      satTotal: satValidation.safeTotal,
      satMath: satValidation.safeMath,
      satRw: satValidation.safeRw,
    });
  }, [profile, satValidation.safeMath, satValidation.safeRw, satValidation.safeTotal, submitted]);

  const handleNumberChange = (
    field: keyof Profile,
    value: string,
    clamp?: { min: number; max: number },
  ) => {
    const numeric = value === "" ? null : Number(value);
    const safe =
      numeric == null || Number.isNaN(numeric)
        ? null
        : clamp
          ? Math.min(clamp.max, Math.max(clamp.min, numeric))
          : numeric;
    setProfile((prev) => ({ ...prev, [field]: safe }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Recommender
        </h1>
        <p className="max-w-2xl text-sm text-zinc-600 dark:text-zinc-300">
          Enter your GPA, test scores, olympiads, and portfolio strength. This
          tool will <span className="font-semibold">rank universities</span>{" "}
          that are relatively better fits and highlight where{" "}
          <GlossaryAutoLink text="full tuition or full ride" /> scholarships
          might be realistic.
        </p>
        <div className="rounded-xl border border-amber-100 bg-amber-50/80 px-3 py-2 text-xs text-amber-900 shadow-sm shadow-amber-200/60 dark:border-amber-900/70 dark:bg-amber-950/40 dark:text-amber-100">
          <p>
            <span className="font-semibold">Disclaimer:</span> This is a
            heuristic tool. It{" "}
            <span className="font-semibold">
              does not replace official admissions guidance
            </span>
            . Always verify requirements, deadlines, and scholarship rules
            using each university&apos;s site and{" "}
            <GlossaryAutoLink text="CDS (Common Data Set)" /> or equivalent
            statistics.
          </p>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-sm shadow-sm shadow-zinc-900/5 dark:border-zinc-800/80 dark:bg-zinc-950/80"
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <FieldGroup label="Predicted Final Attestat GPA (0–5)" required>
            <input
              type="number"
              step="0.01"
              min={0}
              max={5}
              value={profile.finalAttestatGPA ?? ""}
              onChange={(e) =>
                handleNumberChange("finalAttestatGPA", e.target.value, {
                  min: 0,
                  max: 5,
                })
              }
              className="field-input"
            />
          </FieldGroup>
          <FieldGroup label="GPA grades 11–12 (0–5)">
            <input
              type="number"
              step="0.01"
              min={0}
              max={5}
              value={profile.gpa11_12 ?? ""}
              onChange={(e) =>
                handleNumberChange("gpa11_12", e.target.value, {
                  min: 0,
                  max: 5,
                })
              }
              className="field-input"
            />
          </FieldGroup>
          <FieldGroup label="SAT total">
            <input
              type="number"
              value={profile.satTotal ?? ""}
              onChange={(e) => handleNumberChange("satTotal", e.target.value)}
              className="field-input"
            />
            {satValidation.warnings.total && (
              <span className="block text-[11px] text-rose-600 dark:text-rose-300">
                {satValidation.warnings.total}
              </span>
            )}
          </FieldGroup>
          <FieldGroup label="SAT Math">
            <input
              type="number"
              value={profile.satMath ?? ""}
              onChange={(e) => handleNumberChange("satMath", e.target.value)}
              className="field-input"
            />
            {satValidation.warnings.math && (
              <span className="block text-[11px] text-rose-600 dark:text-rose-300">
                {satValidation.warnings.math}
              </span>
            )}
          </FieldGroup>
          <FieldGroup label="SAT Reading & Writing">
            <input
              type="number"
              value={profile.satRw ?? ""}
              onChange={(e) =>
                handleNumberChange("satRw", e.target.value)
              }
              className="field-input"
            />
            {satValidation.warnings.rw && (
              <span className="block text-[11px] text-rose-600 dark:text-rose-300">
                {satValidation.warnings.rw}
              </span>
            )}
          </FieldGroup>
          <FieldGroup label="IELTS / English waiver in hand?">
            <select
              value={profile.hasEnglishWaiver ? "yes" : "no"}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  hasEnglishWaiver: e.target.value === "yes",
                }))
              }
              className="field-input"
            >
              <option value="no">No / not sure</option>
              <option value="yes">Yes, likely satisfied</option>
            </select>
          </FieldGroup>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <FieldGroup
            label="External Summative Assessment results (e.g. “3A*,1A”)"
            helper="Rough text is fine; the tool will approximate A* and A counts."
          >
            <input
              type="text"
              value={profile.externalSummativeAssessmentRaw}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  externalSummativeAssessmentRaw: e.target.value,
                }))
              }
              className="field-input"
            />
          </FieldGroup>
          <FieldGroup label="Olympiad level">
            <select
              value={profile.olympiadLevel}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  olympiadLevel: e.target.value as OlympiadLevel,
                }))
              }
              className="field-input"
            >
              <option value="none">None</option>
              <option value="regional">Regional</option>
              <option value="national">National</option>
              <option value="international">International</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Extracurricular strength">
            <select
              value={profile.extracurricularStrength}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  extracurricularStrength: e.target.value as ExtracurricularStrength,
                }))
              }
              className="field-input"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Target major">
            <select
              value={profile.major}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  major: e.target.value as MajorChoice,
                }))
              }
              className="field-input"
            >
              <option value="CS">Computer Science / Data Science</option>
              <option value="Finance">Finance / Business</option>
              <option value="Engineering">Engineering</option>
              <option value="Other">Other / unsure</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Do you need significant aid?">
            <select
              value={profile.needAid}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  needAid: e.target.value as NeedAid,
                }))
              }
              className="field-input"
            >
              <option value="yes">Yes, I need strong aid</option>
              <option value="no">No, aid is optional</option>
            </select>
          </FieldGroup>
          <FieldGroup label="Language preference">
            <select
              value={profile.languagePreference}
              onChange={(e) =>
                setProfile((prev) => ({
                  ...prev,
                  languagePreference: e.target.value as LanguagePreference,
                }))
              }
              className="field-input"
            >
              <option value="english-only">English‑only teaching</option>
              <option value="willing-local">
                Willing to learn local language
              </option>
            </select>
          </FieldGroup>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-zinc-600 dark:text-zinc-300">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2 text-sm font-medium text-zinc-50 shadow-sm shadow-zinc-900/40 transition hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Run recommender
          </button>
          <button
            type="button"
            onClick={() => {
              setProfile(initialProfile);
              setSubmitted(false);
            }}
            className="text-xs font-medium text-zinc-500 underline decoration-dotted underline-offset-2 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            Reset form
          </button>
        </div>
      </form>

      {submitted && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Ranked recommendations
            </h2>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Higher score ≈ better relative fit given your stats and need for
              aid. Always sanity‑check with your counselor and official data.
            </p>
          </div>

          {results.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              No clear matches yet. Try filling in more fields or relaxing your
              requirements (for example, consider learning the local language).
            </p>
          ) : (
            <div className="grid gap-4 lg:grid-cols-2">
              {results.map((r) => {
                const uni = universities.find((u) => u.slug === r.slug);
                if (!uni) return null;
                const country = countriesBySlug.get(uni.countrySlug);
                const bestDeadline =
                  uni.deadlineUnknown || uni.deadlines.length === 0
                    ? null
                    : uni.deadlines[0];

                return (
                  <button
                    key={uni.slug}
                    type="button"
                    onClick={() => router.push(`/uni/${uni.slug}`)}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/90 p-4 text-left text-sm shadow-sm shadow-zinc-900/5 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-200/60 dark:border-zinc-800/80 dark:bg-zinc-950/80 dark:hover:border-emerald-500/70 dark:hover:shadow-emerald-900/60"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
                            {uni.name}
                          </h3>
                          {country && (
                            <TagPill tone="muted">{country.name}</TagPill>
                          )}
                          <TagPill tone="primary">{uni.tier}</TagPill>
                        </div>
                        <p className="line-clamp-3 text-xs text-zinc-600 dark:text-zinc-300">
                          {r.reason}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1 text-right">
                        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          Score {Math.round(r.score)}
                        </span>
                        {bestDeadline ? (
                          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            Next deadline: {bestDeadline.dateDisplay}
                          </span>
                        ) : (
                          <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                            Deadline unknown
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {uni.recommendedMajors.slice(0, 3).map((m) => (
                          <TagPill key={m}>{m}</TagPill>
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-emerald-700 group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:text-emerald-300 dark:group-hover:text-emerald-200">
                        Open university page →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

interface FieldGroupProps {
  label: string;
  children: React.ReactNode;
  helper?: string;
  required?: boolean;
}

function FieldGroup({ label, children, helper, required }: FieldGroupProps) {
  return (
    <label className="space-y-1 text-xs">
      <span className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-500 dark:text-zinc-400">
        {label}
        {required && (
          <span className="text-[10px] font-normal text-rose-500">*</span>
        )}
      </span>
      {children}
      {helper && (
        <span className="block text-[11px] text-zinc-500 dark:text-zinc-400">
          {helper}
        </span>
      )}
    </label>
  );
}

// ---------- Scoring logic ----------

function parseExternalSummativeAssessment(raw: string) {
  const text = raw.toUpperCase();
  const aStarMatch = text.match(/(\d+)\s*A\*/);
  const aMatch = text.match(/(\d+)\s*A(?!\*)/);
  const aStars = aStarMatch ? Number(aStarMatch[1]) || 0 : 0;
  const as = aMatch ? Number(aMatch[1]) || 0 : 0;
  return { aStars, as };
}

function rankUniversities(profile: Profile): ScoredUni[] {
  const { aStars, as } = parseExternalSummativeAssessment(
    profile.externalSummativeAssessmentRaw,
  );

  const raw: ScoredUni[] = [];

  for (const uni of universities) {
    let score = 0;
    const reasons: string[] = [];

    // Hard filters for explicit thresholds (CityU / PolyU)
    if (uni.slug === "cityu") {
      const eligibleForAny =
        (aStars >= 2 && as >= 1) ||
        ((profile.satTotal ?? 0) >= 1450 && (profile.gpa11_12 ?? 0) >= 4.6);
      if (!eligibleForAny) continue;

      const meetsFullRide =
        aStars >= 3 ||
        ((profile.satTotal ?? 0) >= 1520 &&
          (profile.gpa11_12 ?? 0) >= 4.8 &&
          aStars >= 3);
      if (meetsFullRide) {
        score += 35;
        reasons.push(
          "Profile is in the range of reported full‑ride thresholds at CityU (3A* or ≈1520+ SAT with 4.8+ GPA and strong predicted A*).",
        );
      } else if (aStars >= 2 && as >= 1) {
        score += 25;
        reasons.push(
          "Predicted External Summative Assessment results roughly match reported full‑tuition patterns at CityU (≈2A*+A).",
        );
      }
    }

    if (uni.slug === "polyu") {
      const gpa = profile.finalAttestatGPA ?? 0;
      const eligibleForAny = gpa >= 4.6;
      if (!eligibleForAny) continue;

      if (gpa >= 5 && aStars >= 2) {
        score += 35;
        reasons.push(
          "Final Attestat ≈5.0 and predicted ≥2A* align with reported full‑ride examples at PolyU.",
        );
      } else if (gpa >= 5 && aStars >= 1 && as >= 2) {
        score += 28;
        reasons.push(
          "Strong GPA and predicted A*/A mix look competitive for full‑tuition examples at PolyU.",
        );
      } else if (gpa >= 4.8 && as >= 3) {
        score += 22;
        reasons.push(
          "GPA around 4.8 with several predicted A grades fits patterns for partial‑tuition awards at PolyU.",
        );
      }
    }

    // Major fit
    if (uni.recommendedMajors.includes(profile.major)) {
      score += 20;
      reasons.push(
        `This university is recommended for your target major (${profile.major}).`,
      );
    } else if (profile.major === "Other") {
      score += 8;
      reasons.push("Major is flexible; this university has broad strengths.");
    }

    // GPA alignment
    if (profile.finalAttestatGPA != null) {
      const gpa = profile.finalAttestatGPA;
      if (gpa >= (uni.recommender.minFinalAttestatGPA ?? 4.5)) {
        score += 15;
        reasons.push(
          "Final Attestat GPA is in a strong range for this university.",
        );
      } else if (gpa >= (uni.recommender.minFinalAttestatGPA ?? 4.5) - 0.2) {
        score += 6;
        reasons.push(
          "Final Attestat GPA is slightly below the typical strong range but still plausible.",
        );
      } else {
        score -= 10;
        reasons.push(
          "Final Attestat GPA may be on the low side; consider this more of a reach.",
        );
      }
    }

    // SAT Math & STEM emphasis
    if (profile.satMath != null) {
      if (profile.satMath >= (uni.recommender.minSATMath ?? 700)) {
        score += 10;
        reasons.push("SAT Math is strong for this university.");
      } else if (profile.satMath >= (uni.recommender.minSATMath ?? 700) - 40) {
        score += 4;
        reasons.push("SAT Math is close to typical ranges.");
      } else {
        score -= 4;
      }
    }

    // SAT total
    if (profile.satTotal != null) {
      if (profile.satTotal >= (uni.recommender.minSATTotal ?? 1350)) {
        score += 8;
        reasons.push("Overall SAT is competitive for this university.");
      } else if (
        profile.satTotal >= (uni.recommender.minSATTotal ?? 1350) - 50
      ) {
        score += 3;
      } else {
        score -= 4;
      }
    }

    // Olympiads — bonus especially for HKUST and SNU
    const olympiadBoost =
      profile.olympiadLevel === "international"
        ? 18
        : profile.olympiadLevel === "national"
          ? 12
          : profile.olympiadLevel === "regional"
            ? 6
            : 0;

    if (olympiadBoost > 0 && uni.recommender.emphasizesOlympiads) {
      score += olympiadBoost;
      reasons.push(
        `Olympiad profile (${profile.olympiadLevel}) is a clear plus at this institution.`,
      );
    } else if (olympiadBoost > 0) {
      score += olympiadBoost / 2;
    }

    // Extracurriculars
    if (profile.extracurricularStrength === "high") {
      score += 10;
      reasons.push("Strong extracurriculars support holistic admissions.");
    } else if (profile.extracurricularStrength === "low") {
      score -= 4;
      reasons.push(
        "Weaker extracurriculars; consider focusing more on scholastic‑style universities.",
      );
    }

    // Aid needs vs generosity
    if (profile.needAid === "yes") {
      if (uni.recommender.generousScholarships) {
        score += 12;
        reasons.push(
          "This university is relatively known for stronger scholarships to internationals.",
        );
      } else {
        score -= 4;
      }
    }

    // Language preference
    if (profile.languagePreference === "english-only") {
      if (uni.recommender.englishOnlyFriendly) {
        score += 6;
        reasons.push("Has strong English‑taught options suitable for you.");
      } else {
        score -= 18;
        reasons.push(
          "Many courses require local language; may not match an English‑only preference.",
        );
      }
    }

    if (score <= 0) continue;

    raw.push({
      slug: uni.slug,
      score,
      reason: reasons.join(" "),
    });
  }

  return raw
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}


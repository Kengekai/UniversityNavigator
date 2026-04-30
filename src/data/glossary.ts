import type { VerificationStatus } from "./shared";

export interface GlossaryTerm {
  slug: string;
  term: string;
  shortDefinition: string;
  detailedDefinition: string;
  verificationStatus: VerificationStatus;
  relatedSlugs: string[];
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    slug: "holistic-admissions",
    term: "holistic admissions",
    shortDefinition:
      "Universities look at your full story, not only exam scores.",
    detailedDefinition:
      "Holistic admissions means the university considers multiple aspects of your profile: school grades, national exams, olympiads, projects, essays, recommendations, context, and fit for the programme. Minimum GPA or test scores may exist, but they are rarely the only deciding factor. Many top Asian and Middle Eastern universities use holistic review for international applicants.",
    verificationStatus: "verified",
    relatedSlugs: [
      "scholastic-admissions",
      "merit-based",
      "need-based",
      "waiver",
    ],
  },
  {
    slug: "scholastic-admissions",
    term: "scholastic admissions",
    shortDefinition:
      "Admissions driven mainly by hard thresholds like GPA and test scores.",
    detailedDefinition:
      "Scholastic admissions focus mostly on academic metrics such as final Attestat GPA, External Summative Assessment results predictions, SAT / ACT scores, or similar exams. Universities using scholastic models often publish example scholarship cut‑offs—for instance, specific combinations of GPA and A* grades for full tuition or full ride awards.",
    verificationStatus: "verified",
    relatedSlugs: ["holistic-admissions", "full-tuition", "full-ride"],
  },
  {
    slug: "full-tuition",
    term: "full tuition",
    shortDefinition:
      "Scholarship that pays 100% of tuition but not necessarily living costs.",
    detailedDefinition:
      "A full‑tuition scholarship normally covers the official tuition fee for your programme. You are usually still responsible for accommodation, food, travel, and other living expenses unless separate stipends are provided. Always confirm exactly what is covered in the offer letter.",
    verificationStatus: "verified",
    relatedSlugs: ["full-ride", "merit-based", "need-based"],
  },
  {
    slug: "full-ride",
    term: "full ride",
    shortDefinition:
      "Scholarship that aims to cover tuition plus most living costs.",
    detailedDefinition:
      "Full‑ride scholarships typically include full tuition plus substantial support for housing and basic living costs, and sometimes flights, books, and insurance. Marketing language is not always precise, so treat any “full ride” claim carefully and check the detailed breakdown.",
    verificationStatus: "needs-check",
    relatedSlugs: ["full-tuition", "merit-based", "need-based"],
  },
  {
    slug: "deposit",
    term: "acceptance fee",
    shortDefinition:
      "Up‑front payment required after you accept an offer to secure your seat.",
    detailedDefinition:
      "Many universities require a non‑refundable or partially refundable acceptance fee once you accept an offer. The amount can be small or several thousand dollars. For international students this is often due quickly, so you should read the refund rules and payment deadlines in the official offer letter and portal.",
    verificationStatus: "verified",
    relatedSlugs: ["conditional-offer"],
  },
  {
    slug: "conditional-offer",
    term: "conditional offer",
    shortDefinition:
      "Offer that only becomes final if you later meet specific conditions.",
    detailedDefinition:
      "A conditional offer is an acceptance that depends on future conditions—commonly achieving certain final grades, submitting official documents, or meeting language requirements. For example, you might receive an offer that requires a particular Attestat GPA or External Summative Assessment results. If those conditions are not met, the offer can be withdrawn or downgraded.",
    verificationStatus: "verified",
    relatedSlugs: ["predicted-grades", "deposit"],
  },
  {
    slug: "predicted-grades",
    term: "predicted grades",
    shortDefinition:
      "Teacher estimates of your future exam grades used in early decisions.",
    detailedDefinition:
      "Predicted grades are forecasts from your school (for External Summative Assessment results, IB, etc.) that universities use before your final exams. Many Hong Kong and UK‑linked universities rely heavily on predicted grades to give conditional offers and to decide scholarship bands, especially at the full‑tuition or full‑ride level.",
    verificationStatus: "verified",
    relatedSlugs: ["conditional-offer", "holistic-admissions"],
  },
  {
    slug: "cds-common-data-set",
    term: "CDS (Common Data Set)",
    shortDefinition:
      "Standardised report where many universities publish admissions and aid statistics.",
    detailedDefinition:
      "The Common Data Set (CDS) is a shared format used mainly by US universities to publish detailed numbers on admissions, test scores, and financial aid. Some branch campuses in the Gulf use similar fact sheets even if they do not call them CDS. When you see claims about acceptance rates or number of full rides, the safest check is the latest CDS or equivalent statistics.",
    verificationStatus: "verified",
    relatedSlugs: ["merit-based", "need-based"],
  },
  {
    slug: "waiver",
    term: "waiver",
    shortDefinition:
      "Official permission to skip a requirement such as IELTS / TOEFL or an application fee.",
    detailedDefinition:
      "A waiver is formal approval from the university that you do not need to complete a requirement that is normally mandatory. Typical cases include English‑test waivers based on SAT Reading & Writing or prior study in English, and fee waivers for certain applicants. Policies are institution‑specific and can change yearly.",
    verificationStatus: "needs-check",
    relatedSlugs: ["holistic-admissions"],
  },
  {
    slug: "merit-based",
    term: "merit-based",
    shortDefinition:
      "Scholarships or decisions driven mainly by your achievements, not your family income.",
    detailedDefinition:
      "Merit‑based aid rewards academic excellence, olympiads, research, leadership, and other achievements. In most of the regions covered here, large scholarships for international students are primarily merit‑based rather than purely need‑based.",
    verificationStatus: "verified",
    relatedSlugs: ["need-based", "holistic-admissions", "scholastic-admissions"],
  },
  {
    slug: "need-based",
    term: "need-based",
    shortDefinition:
      "Financial aid that depends mainly on your family’s ability to pay.",
    detailedDefinition:
      "Need‑based aid looks at your family income, savings, and other financial factors to decide how much support to offer. Pure need‑based models are common in the US, but in Asia and the Gulf, many schemes mix merit with need or are primarily merit‑driven.",
    verificationStatus: "verified",
    relatedSlugs: ["merit-based"],
  },
];

export const glossaryBySlug = new Map(glossaryTerms.map((t) => [t.slug, t]));


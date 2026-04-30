import type {
  MajorCategory,
  VerificationNote,
  VerificationStatus,
} from "./shared";

export type UniTier = "Tier 1" | "Tier 2" | "Other";

export type AdmissionsStyle = "holistic" | "scholastic" | "mixed" | "unknown";

export interface ScholarshipCondition {
  id: string;
  label: string;
  description: string;
  verificationStatus: VerificationStatus;
}

export interface DeadlineInfo {
  id: string;
  type?: "Early" | "Regular" | "Rolling";
  label: string;
  dateDisplay: string;
  startDateISO?: string;
  endDateISO?: string;
  dateISO?: string;
  verificationStatus: VerificationStatus;
}

export interface AcceptanceFeeInfo {
  amount?: number;
  currency?: string;
  status: VerificationStatus;
  note: string;

  amountDisplay?: string;
}

export interface SourceLink {
  label: string;
  url?: string;
  verificationStatus: VerificationStatus;
}

export interface RecommenderProfile {
  minFinalAttestatGPA?: number;
  minGPA11_12?: number;
  minSATTotal?: number;
  minSATMath?: number;
  emphasizesOlympiads?: boolean;
  strongForMajors: MajorCategory[];
  generousScholarships?: boolean;
  englishOnlyFriendly?: boolean;
  notes: string;
}

export interface University {
  slug: string;
  name: string;
  countrySlug: string;
  city?: string;
  tier: UniTier;
  overview: string;
  overviewBlocks?: string[];
  strengths?: string[];
  employerReputationNote: string;
  admissionsStyle: AdmissionsStyle;
  languageOfInstruction: string;
  keyPoints: string[];
  recommendedMajors: MajorCategory[];
  scholarshipOverview: string;
  scholarships: ScholarshipCondition[];
  scholarshipNotes?: VerificationNote[];
  acceptanceFee?: AcceptanceFeeInfo;
  deadlines: DeadlineInfo[];
  deadlineUnknown?: boolean;
  documentsDeadline?: DeadlineInfo;
  notesForCentralAsia: string[];
  notesForKZ?: string[];
  verificationNotes: VerificationNote[];
  tags: string[];
  sources: SourceLink[];
  recommender: RecommenderProfile;
}

export const universities: University[] = [
  // Hong Kong — Tier 1
  {
    slug: "hku",
    name: "The University of Hong Kong (HKU)",
    countrySlug: "hong-kong",
    city: "Hong Kong",
    tier: "Tier 1",
    overview:
      "Flagship research university with strong local employer prestige, especially in finance, law, and medicine, and solid CS options.",
    overviewBlocks: [
      "HKU is often chosen for its broad academic coverage (from quantitative majors to humanities and professional fields) and its strong local brand recognition in Hong Kong.",
      "For applicants targeting CS or Finance, HKU can work well if you combine strong academics with credible projects/activities. The admissions approach is commonly described as holistic, so narrative and fit can matter alongside scores.",
      "Scholarship outcomes tend to be cohort-dependent. Treat any specific cut-off claims as needs-check unless you have an official scholarship document for your intake.",
    ],
    strengths: [
      "Strong employer recognition in Hong Kong across many fields",
      "Breadth of majors and academic pathways",
      "Good fit for Finance/CS applicants who also have strong extracurricular evidence",
    ],
    employerReputationNote:
      "Considered one of the top local brands; HKU graduates are widely recognised by Hong Kong employers.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Primarily English for international‑targeted programmes.",
    keyPoints: [
      "Holistic review combining Attestat / school grades, standardized tests, and overall profile.",
      "Scholarships are merit‑based and typically defined after offer rather than via fixed public tables.",
    ],
    recommendedMajors: ["Finance", "CS", "Other"],
    scholarshipOverview:
      "Entrance scholarships exist at full‑tuition and partial‑tuition levels; competitiveness depends heavily on cohort and programme.",
    scholarships: [
      {
        id: "hku-merit",
        label: "Merit‑based entrance awards",
        description:
          "Tiered entrance scholarships for strong international applicants; exact GPA / test ranges and renewal rules vary by year.",
        verificationStatus: "needs-check",
      },
    ],
    scholarshipNotes: [
      {
        text: "HKU scholarship conditions vary by year and faculty. Always verify the exact criteria, award amounts, and renewal rules on official HKU pages for your intake.",
        status: "needs-check",
      },
    ],
    acceptanceFee: {
      amountDisplay: "Programme‑dependent (often several thousand HKD).",
      note:
        "Acceptance fee amount and refund rules are confirmed only in the official offer letter and admissions portal.",
      status: "needs-check",
    },
    deadlines: [
      {
        id: "hku-early",
        type: "Early",
        label: "Early / first-round evaluation",
        dateDisplay: "2025-11-26 12:00 (HKT)",
        dateISO: "2025-11-26T12:00:00+08:00",
        verificationStatus: "verified",
      },
      {
        id: "hku-rolling",
        type: "Rolling",
        label: "Rolling until",
        dateDisplay: "2026-08-21 12:00 (HKT)",
        dateISO: "2026-08-21T12:00:00+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Strong Attestat GPA plus solid SAT / External Summative Assessment results and extracurriculars are important for CS / Finance.",
      "Good option if you want a top‑tier Hong Kong brand with broad major offerings.",
    ],
    verificationNotes: [
      {
        text: "Exact scholarship amounts and renewal conditions differ by faculty and year.",
        status: "needs-check",
      },
    ],
    tags: ["Hong Kong", "Tier 1", "holistic", "CS", "Finance", "full tuition"],
    sources: [
      {
        label: "HKU international admissions",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minSATTotal: 1450,
      minSATMath: 700,
      emphasizesOlympiads: true,
      strongForMajors: ["CS", "Finance", "Other"],
      generousScholarships: false,
      englishOnlyFriendly: true,
      notes:
        "Best suited to very strong academic profiles; scholarships exist but are more limited than some Tier 2 options.",
    },
  },
  {
    slug: "hkust",
    name: "Hong Kong University of Science and Technology (HKUST)",
    countrySlug: "hong-kong",
    city: "Hong Kong",
    tier: "Tier 1",
    overview:
      "STEM‑heavy university with strong CS, engineering, and business; known for an intense, tech‑oriented environment.",
    overviewBlocks: [
      "HKUST is often associated with a STEM- and entrepreneurship-heavy student culture. For engineering and CS applicants, it can feel more focused and intense than broader comprehensive universities.",
      "Applicants frequently describe HKUST as valuing evidence of quantitative strength (e.g., strong math profile, competitions) alongside academic results. Treat any specific weighting claims as needs-check unless you have official guidance.",
      "Scholarships exist and can be substantial, but the decision process is not always published as a simple numeric table.",
    ],
    strengths: [
      "Strong CS and engineering environment",
      "Quantitative and project-driven student culture",
      "Often attractive for applicants with strong competition/olympiad profiles (needs-check)",
    ],
    employerReputationNote:
      "Highly regarded for quantitative majors; HKUST CS and engineering graduates are visible in tech and finance roles.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Primarily English for undergraduate programmes.",
    keyPoints: [
      "Olympiad and competition results are particularly valued in STEM applications.",
      "Scholarship decisions are holistic; fixed numeric tables are less commonly published.",
    ],
    recommendedMajors: ["CS", "Engineering", "Finance"],
    scholarshipOverview:
      "Merit‑based entrance scholarships at varying levels; strong STEM and olympiad profiles are competitive.",
    scholarships: [
      {
        id: "hkust-merit",
        label: "Merit entrance scholarships",
        description:
          "Awards for outstanding academic and olympiad profiles; details differ by intake.",
        verificationStatus: "needs-check",
      },
    ],
    scholarshipNotes: [
      {
        text: "HKUST scholarship conditions vary by year and programme. Do not rely on informal cut-offs; confirm using official HKUST scholarship documentation for your intake.",
        status: "needs-check",
      },
    ],
    acceptanceFee: {
      amountDisplay: "Varies by programme.",
      note:
        "Acceptance fee figures should be taken only from official HKUST documents and portal messages.",
      status: "needs-check",
    },
    deadlines: [
      {
        id: "hkust-regular",
        type: "Regular",
        label: "Regular / main",
        dateDisplay: "2026-01-08 (HKT)",
        dateISO: "2026-01-08T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Very attractive if you have strong math / informatics olympiad results.",
      "Expect a demanding academic workload and competitive peer group.",
    ],
    verificationNotes: [],
    tags: ["Hong Kong", "Tier 1", "holistic", "CS", "Engineering"],
    sources: [
      {
        label: "HKUST international undergraduate admissions",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minSATTotal: 1450,
      minSATMath: 750,
      emphasizesOlympiads: true,
      strongForMajors: ["CS", "Engineering"],
      generousScholarships: true,
      englishOnlyFriendly: true,
      notes:
        "Excellent fit for competition‑heavy STEM students; scholarships are realistic for top olympiad profiles.",
    },
  },
  {
    slug: "cuhk",
    name: "The Chinese University of Hong Kong (CUHK)",
    countrySlug: "hong-kong",
    city: "Hong Kong",
    tier: "Tier 1",
    overview:
      "Comprehensive university with strengths in business, humanities, and STEM, offering a more collegiate campus feel.",
    overviewBlocks: [
      "CUHK is often described as having a more campus-centric, collegiate feel compared with some other Hong Kong universities, with strong programmes across business, humanities, and selected STEM areas.",
      "For many applicants, CUHK is appealing if you want a balanced academic experience and a well-recognised brand while still keeping access to Hong Kong’s internship ecosystem.",
      "Scholarship outcomes can be strong, but the criteria and award levels vary by year and faculty—verify on official pages for your specific programme.",
    ],
    strengths: [
      "Strong brand recognition in Hong Kong",
      "Balanced university profile across fields",
      "Often attractive for business/finance applicants",
    ],
    employerReputationNote:
      "Well‑known to Hong Kong employers; strong in business, finance, and selected STEM areas.",
    admissionsStyle: "holistic",
    languageOfInstruction:
      "English for many programmes aimed at internationals; some majors include Chinese elements.",
    keyPoints: [
      "Holistic review of academics, tests, and fit.",
      "Scholarships are merit‑based and can reach full‑tuition levels for strong applicants.",
    ],
    recommendedMajors: ["Finance", "CS", "Other"],
    scholarshipOverview:
      "Entrance awards at multiple levels; exact GPA / test expectations differ by faculty.",
    scholarships: [
      {
        id: "cuhk-entrance",
        label: "Entrance scholarships",
        description:
          "Scholarships up to full tuition and beyond; details and amounts vary by year and programme.",
        verificationStatus: "needs-check",
      },
    ],
    scholarshipNotes: [
      {
        text: "CUHK scholarship conditions vary by year and faculty. Verify the exact eligibility rules, award levels, and renewal requirements on official CUHK pages for your specific programme.",
        status: "needs-check",
      },
    ],
    acceptanceFee: {
      amountDisplay: "Stated in individual offer letters.",
      note:
        "Acceptance fee and refund policy must be checked on the CUHK portal for your intake.",
      status: "needs-check",
    },
    deadlines: [
      {
        id: "cuhk-early",
        type: "Early",
        label: "Early consideration",
        dateDisplay: "2025-11-13 (HKT)",
        dateISO: "2025-11-13T23:59:59+08:00",
        verificationStatus: "verified",
      },
      {
        id: "cuhk-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-01-08 23:59 (HKT)",
        dateISO: "2026-01-08T23:59:00+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Balanced option for students wanting strong academics plus a relatively traditional campus community.",
    ],
    verificationNotes: [],
    tags: ["Hong Kong", "Tier 1", "holistic", "Finance", "CS"],
    sources: [
      {
        label: "CUHK admissions and scholarships",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.7,
      minSATTotal: 1400,
      minSATMath: 700,
      emphasizesOlympiads: false,
      strongForMajors: ["Finance", "CS", "Other"],
      generousScholarships: true,
      englishOnlyFriendly: true,
      notes:
        "Good fit if you want strong academics with somewhat less competition than HKUST in hardcore STEM.",
    },
  },

  // Hong Kong — Tier 2 (with more explicit thresholds)
  {
    slug: "polyu",
    name: "The Hong Kong Polytechnic University (PolyU)",
    countrySlug: "hong-kong",
    city: "Hong Kong",
    tier: "Tier 2",
    overview:
      "Applied, industry‑oriented university with strengths in engineering, design, and technology‑driven business.",
    overviewBlocks: [
      "PolyU is often chosen for its applied, industry-oriented style, with strong engineering and practical programmes. Many students value the hands-on nature and the connection to employability outcomes.",
      "Scholarship conversations around PolyU are common among applicants because people report clearer bands in some years. Treat numeric thresholds as user-provided or needs-check unless you have the official scholarship table for your intake.",
      "If you are comparing Tier 2 options in Hong Kong, PolyU is frequently considered a strong balance of employability and scholarship potential for high-grade applicants.",
    ],
    strengths: [
      "Applied engineering and practical training",
      "Often discussed for scholarship competitiveness (verify each year)",
      "Industry-linked orientation",
    ],
    employerReputationNote:
      "Well‑regarded for practical, industry‑ready graduates in engineering and design‑related fields.",
    admissionsStyle: "scholastic",
    languageOfInstruction:
      "English for most international programmes, with some Chinese‑medium courses.",
    keyPoints: [
      "Scholarship decisions are more threshold‑driven than at some Tier 1 universities.",
      "Frequently mentioned by applicants as offering full‑tuition and full‑ride packages for top profiles.",
    ],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview:
      "Polynomial combinations of Attestat GPA and predicted External Summative Assessment results form common examples; thresholds can change by year.",
    scholarships: [
      {
        id: "polyu-full-ride",
        label: "Full ride (illustrative)",
        description:
          "Examples often mention around 5.0 final Attestat GPA plus ≥2 A* predicted in External Summative Assessment results for top awards; confirm current policy with PolyU.",
        verificationStatus: "needs-check",
      },
      {
        id: "polyu-full-tuition",
        label: "Full tuition (illustrative)",
        description:
          "Combinations such as 5.0 GPA with 1 A* + 2 A predicted are cited for full‑tuition level offers in some years.",
        verificationStatus: "needs-check",
      },
      {
        id: "polyu-half-tuition",
        label: "Partial tuition (illustrative)",
        description:
          "Around 4.8 Attestat GPA with several predicted A grades can correspond to partial‑tuition awards.",
        verificationStatus: "needs-check",
      },
    ],
    scholarshipNotes: [
      {
        text: "PolyU scholarship examples (user-provided): 5.0 predicted Final Attestat GPA + 2 A* = full ride; 5.0 + 1A*2A = full tuition; 4.8 + 3A = half tuition.",
        status: "user-provided",
      },
    ],
    acceptanceFee: {
      amountDisplay: "Programme‑specific.",
      note:
        "Always rely on your official PolyU offer letter / portal for the exact acceptance fee and refundability.",
      status: "needs-check",
    },
    deadlines: [
      {
        id: "polyu-regular",
        type: "Regular",
        label: "Regular / main",
        dateDisplay: "2026-01-15 (HKT)",
        dateISO: "2026-01-15T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Attractive for Attestat + External Summative Assessment students with high grades who want clearer scholarship bands.",
    ],
    verificationNotes: [
      {
        text: "All numeric thresholds are examples and must be confirmed using official PolyU communications.",
        status: "needs-check",
      },
    ],
    tags: [
      "Hong Kong",
      "Tier 2",
      "scholastic",
      "Engineering",
      "CS",
      "full ride",
      "full tuition",
    ],
    sources: [
      {
        label: "PolyU admissions and scholarship pages",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minSATTotal: 1350,
      minSATMath: 700,
      emphasizesOlympiads: false,
      strongForMajors: ["Engineering", "CS", "Other"],
      generousScholarships: true,
      englishOnlyFriendly: true,
      notes:
        "Great balance if you have high grades and predictions, even without very strong olympiads.",
    },
  },
  {
    slug: "cityu",
    name: "City University of Hong Kong (CityU)",
    countrySlug: "hong-kong",
    city: "Hong Kong",
    tier: "Tier 2",
    overview:
      "Practical, industry‑linked university with strong CS and business programmes and well‑known scholarship schemes.",
    overviewBlocks: [
      "CityU is a common target for applicants who want a strong Hong Kong CS/business option with a reputation for substantial scholarships in some cycles.",
      "Compared with some Tier 1 universities, CityU is often described as more threshold-driven for scholarship evaluation, but you should still expect holistic elements (programme fit, documentation quality) to matter.",
      "Treat any exact scholarship cut-offs as user-provided or needs-check unless you have the official scholarship document for your year.",
    ],
    strengths: [
      "Strong visibility among applicants for CS + scholarship potential",
      "Industry-linked orientation",
      "Often discussed with clearer scholarship thresholds (verify)",
    ],
    employerReputationNote:
      "Recognised for computing and business graduates; CityU CS alumni appear across Hong Kong tech firms.",
    admissionsStyle: "scholastic",
    languageOfInstruction: "Primarily English for CS and many international tracks.",
    keyPoints: [
      "Relatively explicit scholarship thresholds compared with some Tier 1 universities.",
      "Some CS programmes highlight placements or co‑op style experiences.",
    ],
    recommendedMajors: ["CS", "Engineering"],
    scholarshipOverview:
      "Example patterns cite 3A* or ≈1520 SAT with high GPA for full‑ride level awards and 2A*+A for full tuition; must be verified each year.",
    scholarships: [
      {
        id: "cityu-full-ride",
        label: "Full ride (illustrative)",
        description:
          "Commonly reported combinations include 3 A* predicted in External Summative Assessment results, or SAT ≈1520+ plus GPA ≈4.8 in grades 11–12 with strong predicted A* grades.",
        verificationStatus: "needs-check",
      },
      {
        id: "cityu-full-tuition",
        label: "Full tuition (illustrative)",
        description:
          "Combinations such as 2 A* + 1 A predicted are often mentioned for full‑tuition level awards.",
        verificationStatus: "needs-check",
      },
    ],
    scholarshipNotes: [
      {
        text: "CityU scholarship examples (user-provided): 3A* OR SAT 1520 + GPA 4.8 (grades 11–12) = full ride (SAT track: include predicted 3A* note); 2A*A = full tuition.",
        status: "user-provided",
      },
    ],
    acceptanceFee: {
      amountDisplay: "Specified in offer documents.",
      note:
        "The acceptance fee and refund policy must be read directly from the official CityU admission offer.",
      status: "needs-check",
    },
    deadlines: [
      {
        id: "cityu-early",
        type: "Early",
        label: "Early",
        dateDisplay: "2025-11-15 (HKT)",
        dateISO: "2025-11-15T23:59:59+08:00",
        verificationStatus: "verified",
      },
      {
        id: "cityu-regular",
        type: "Regular",
        label: "Regular / main",
        dateDisplay: "2026-01-15 (HKT)",
        dateISO: "2026-01-15T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Very popular among Central Asia applicants for CS with strong grades and tests.",
      "If you apply with SAT, universities may still expect strong predicted External Summative Assessment results when applicable.",
    ],
    verificationNotes: [
      {
        text: "Exact External Summative Assessment and SAT thresholds are subject to change; always cross‑check with official CityU material.",
        status: "needs-check",
      },
    ],
    tags: ["Hong Kong", "Tier 2", "scholastic", "CS", "full ride", "full tuition"],
    sources: [
      {
        label: "CityU scholarship scheme for international students",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minGPA11_12: 4.8,
      minSATTotal: 1450,
      minSATMath: 740,
      emphasizesOlympiads: false,
      strongForMajors: ["CS", "Engineering"],
      generousScholarships: true,
      englishOnlyFriendly: true,
      notes:
        "Excellent option if your main strength is very high GPA + SAT rather than olympiads.",
    },
  },
  {
    slug: "hkbu",
    name: "Hong Kong Baptist University (HKBU)",
    countrySlug: "hong-kong",
    city: "Hong Kong",
    tier: "Tier 2",
    overview:
      "Comprehensive university with strengths in communication, media, business, and selected STEM areas.",
    overviewBlocks: [
      "HKBU is often considered for applicants who want a broader university experience with particular strengths in communication/media and a range of business programmes.",
      "For scholarships, criteria can vary by faculty and intake year. If you encounter alternative dates or faculty-specific cycles, treat those as needs-check unless confirmed on the official admissions page.",
      "HKBU can still be a good pathway into Hong Kong’s opportunity ecosystem, but programme-level fit matters a lot.",
    ],
    strengths: [
      "Communication/media and business strengths",
      "Often more flexible fit depending on programme",
      "Potential scholarship options (verify)",
    ],
    employerReputationNote:
      "Recognised in media / communication fields and increasingly visible in business and data‑related roles.",
    admissionsStyle: "mixed",
    languageOfInstruction: "English‑medium for most international‑oriented programmes.",
    keyPoints: [
      "Mix of scholastic thresholds and holistic review, depending on programme.",
      "Can offer competitive full‑tuition or partial‑tuition awards for strong applicants.",
    ],
    recommendedMajors: ["Other", "Finance", "CS"],
    scholarshipOverview:
      "Entrance scholarships at varying levels, often tied to academic bands.",
    scholarships: [
      {
        id: "hkbu-entrance",
        label: "Entrance scholarships",
        description:
          "Awards including full and partial tuition, with criteria varying by year, major, and applicant pool.",
        verificationStatus: "needs-check",
      },
    ],
    acceptanceFee: {
      amountDisplay: "Included in offer details.",
      note:
        "Always check your official HKBU admission package for acceptance fee size and refund conditions.",
      status: "needs-check",
    },
    deadlines: [
      {
        id: "hkbu-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-01-09 (HKT)",
        dateISO: "2026-01-09T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Useful option if you prioritise media/communication or combined business‑data programmes.",
    ],
    verificationNotes: [],
    tags: ["Hong Kong", "Tier 2", "mixed", "full tuition"],
    sources: [
      {
        label: "HKBU global admissions",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.5,
      minSATTotal: 1300,
      minSATMath: 680,
      emphasizesOlympiads: false,
      strongForMajors: ["Other", "Finance", "CS"],
      generousScholarships: true,
      englishOnlyFriendly: true,
      notes:
        "Good match for solid students who want wider major options and a less STEM‑intense environment.",
    },
  },

  // Korea — example entry for SKY
  {
    slug: "snu",
    name: "Seoul National University (SNU)",
    countrySlug: "korea",
    city: "Seoul",
    tier: "Tier 1",
    overview:
      "Korea’s top national university, extremely competitive with a strong research culture.",
    employerReputationNote:
      "Seen domestically as the premier brand; SNU graduates are highly sought after in many sectors.",
    admissionsStyle: "holistic",
    languageOfInstruction:
      "Mix of Korean and English; many undergraduate courses require Korean.",
    keyPoints: [
      "Research‑oriented environment with a heavy academic workload.",
      "Scholarships for internationals exist through national and institutional schemes.",
    ],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview:
      "Various national and university scholarships exist; details depend on programme and year.",
    scholarships: [],
    deadlines: [
      {
        id: "snu-regular-window",
        type: "Regular",
        label: "Regular window",
        dateDisplay: "2026-03-03 10:00 → 2026-03-05 17:00 (KST)",
        startDateISO: "2026-03-03T10:00:00+09:00",
        endDateISO: "2026-03-05T17:00:00+09:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Korean language learning is effectively required for full academic and social participation.",
    ],
    verificationNotes: [],
    tags: ["Korea", "Tier 1", "holistic", "Engineering", "CS"],
    sources: [
      {
        label: "SNU Office of International Affairs",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minSATTotal: 1450,
      minSATMath: 740,
      emphasizesOlympiads: true,
      strongForMajors: ["Engineering", "CS"],
      generousScholarships: false,
      englishOnlyFriendly: false,
      notes:
        "Consider SNU as a reach option if you are ready for Korean‑medium study and research‑heavy programmes.",
    },
  },

  // Singapore
  {
    slug: "nus",
    name: "National University of Singapore (NUS)",
    countrySlug: "singapore",
    city: "Singapore",
    tier: "Tier 1",
    overview:
      "Ultra-competitive flagship university with strong CS/engineering/business and very high admissions standards for internationals.",
    overviewBlocks: [
      "NUS is widely seen as Singapore’s flagship and is often chosen for its rigorous academics and strong recruiting ecosystem.",
      "For Kazakhstan and Central Asia applicants, the main decision is risk: NUS can be a higher-bar, lower-forgiveness option compared to some Hong Kong Tier 2 pathways, even for strong students.",
      "Applicants sometimes discuss rumours about nationality-related transcript concerns or scholarship counts; treat such claims as unverified/user-provided unless you can confirm via official sources.",
    ],
    strengths: [
      "Strong CS and engineering ecosystem",
      "Competitive recruiting environment",
      "High academic intensity",
    ],
    employerReputationNote:
      "Strong regional brand with broad employer recognition across Asia, especially in tech and business.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: [
      "Very competitive for international applicants.",
      "Scholarship structures can include additional obligations depending on award (needs-check).",
    ],
    recommendedMajors: ["CS", "Engineering", "Finance"],
    scholarshipOverview:
      "Merit-based awards exist but are highly competitive; criteria vary by award and year.",
    scholarships: [],
    scholarshipNotes: [
      {
        text: "Rumour (user-provided): some applicants believe there is bias vs Kazakh applicants due to past transcript issues. Treat as unverified.",
        status: "user-provided",
      },
      {
        text: "Claims like “50 full rides for all internationals” are not confirmed; treat as needs-check unless you have an official scholarship document.",
        status: "needs-check",
      },
    ],
    deadlines: [
      {
        id: "nus-regular-window",
        type: "Regular",
        label: "Regular window",
        dateDisplay: "2025-12-03 → 2026-02-23 (SGT)",
        startDateISO: "2025-12-03T00:00:00+08:00",
        endDateISO: "2026-02-23T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Treat NUS as a high-reach option unless your profile is very strong academically with visible impact (projects/olympiads/leadership).",
    ],
    verificationNotes: [],
    tags: ["Singapore", "Tier 1", "holistic", "CS", "Engineering", "Finance"],
    sources: [
      {
        label: "NUS undergraduate admissions",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.9,
      minSATTotal: 1500,
      minSATMath: 760,
      emphasizesOlympiads: true,
      strongForMajors: ["CS", "Engineering", "Finance"],
      generousScholarships: false,
      englishOnlyFriendly: true,
      notes: "Very high bar; consider as reach unless your profile is exceptional.",
    },
  },
  {
    slug: "ntu",
    name: "Nanyang Technological University (NTU)",
    countrySlug: "singapore",
    city: "Singapore",
    tier: "Tier 1",
    overview:
      "Top Singapore university with strong engineering and CS, very competitive for internationals.",
    overviewBlocks: [
      "NTU is a top option in Singapore with a strong engineering reputation and competitive CS pathways.",
      "Like NUS, the key practical consideration is competitiveness: strong academics alone may not guarantee admission or major scholarships.",
    ],
    strengths: ["Engineering focus", "Strong STEM pathways", "Recruiting strength"],
    employerReputationNote:
      "Strong brand recognition in Singapore and the region, especially for engineering.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: ["Highly competitive", "Scholarships exist but vary by year"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview:
      "Scholarships are competitive; confirm requirements on the official NTU scholarships pages.",
    scholarships: [],
    deadlines: [
      {
        id: "ntu-regular-window",
        type: "Regular",
        label: "Regular window",
        dateDisplay: "2025-10-15 → 2026-03-19 (SGT)",
        startDateISO: "2025-10-15T00:00:00+08:00",
        endDateISO: "2026-03-19T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Strong fit for engineering-oriented applicants; treat as reach if you need major scholarships.",
    ],
    verificationNotes: [],
    tags: ["Singapore", "Tier 1", "holistic", "Engineering", "CS"],
    sources: [
      {
        label: "NTU undergraduate admissions",
        verificationStatus: "verified",
      },
    ],
    recommender: {
      minFinalAttestatGPA: 4.85,
      minSATTotal: 1470,
      minSATMath: 750,
      emphasizesOlympiads: true,
      strongForMajors: ["Engineering", "CS"],
      generousScholarships: false,
      englishOnlyFriendly: true,
      notes: "Very competitive; best for strong STEM profiles.",
    },
  },

  // Korea — additional universities
  {
    slug: "korea-university",
    name: "Korea University",
    countrySlug: "korea",
    city: "Seoul",
    tier: "Tier 1",
    overview:
      "Top private university with strong business and broad programmes; competitive international admissions.",
    overviewBlocks: [
      "Korea University is one of Korea’s most well-known private universities, often considered alongside SNU and Yonsei.",
      "International admissions are commonly treated as holistic, and timelines can be tight—plan documents early.",
    ],
    strengths: ["Strong overall brand in Korea", "Broad major coverage", "Competitive peer group"],
    employerReputationNote:
      "Strong domestic brand; graduates are well-regarded in Korean corporate and professional settings.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Mixed (Korean + English; verify by major)",
    keyPoints: ["Holistic admissions for many international tracks"],
    recommendedMajors: ["CS", "Engineering", "Other"],
    scholarshipOverview: "Scholarships exist; confirm by programme.",
    scholarships: [],
    deadlines: [
      {
        id: "ku-regular-window",
        type: "Regular",
        label: "Regular window",
        dateDisplay: "2026-03-02 10:00 → 2026-03-27 17:00 (KST)",
        startDateISO: "2026-03-02T10:00:00+09:00",
        endDateISO: "2026-03-27T17:00:00+09:00",
        verificationStatus: "verified",
      },
    ],
    documentsDeadline: {
      id: "ku-docs",
      label: "Submit documents by",
      dateDisplay: "2026-03-31 17:00 (KST)",
      dateISO: "2026-03-31T17:00:00+09:00",
      verificationStatus: "verified",
    },
    deadlineUnknown: false,
    notesForCentralAsia: [
      "Korean language can be important for full integration and internships; verify programme language.",
    ],
    verificationNotes: [],
    tags: ["Korea", "Tier 1", "holistic"],
    sources: [
      { label: "Korea University international admissions", verificationStatus: "verified" },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minSATTotal: 1400,
      minSATMath: 720,
      emphasizesOlympiads: false,
      strongForMajors: ["Other", "CS", "Engineering"],
      generousScholarships: false,
      englishOnlyFriendly: false,
      notes: "Competitive; verify language requirements early.",
    },
  },
  {
    slug: "yonsei",
    name: "Yonsei University",
    countrySlug: "korea",
    city: "Seoul",
    tier: "Tier 1",
    overview:
      "Highly regarded private university; international admissions details vary by programme.",
    overviewBlocks: [
      "Yonsei is commonly grouped with Korea University as a top private university in Korea.",
      "Deadlines and international pathways can vary by programme and year—treat dates as verify-first unless you have the official schedule.",
    ],
    strengths: ["Strong brand", "Broad programmes"],
    employerReputationNote:
      "Strong domestic brand recognition and alumni network.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Mixed (verify by programme)",
    keyPoints: ["Holistic admissions in many international routes"],
    recommendedMajors: ["Other", "CS", "Engineering"],
    scholarshipOverview: "Scholarships exist; confirm by programme.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Confirm the exact international admissions track and language requirements."],
    verificationNotes: [],
    tags: ["Korea", "Tier 1", "holistic"],
    sources: [
      { label: "Yonsei international admissions", verificationStatus: "needs-check" },
    ],
    recommender: {
      minFinalAttestatGPA: 4.75,
      minSATTotal: 1400,
      minSATMath: 700,
      emphasizesOlympiads: false,
      strongForMajors: ["Other", "CS", "Engineering"],
      generousScholarships: false,
      englishOnlyFriendly: false,
      notes: "Strong option but deadlines vary; treat as needs-check until confirmed.",
    },
  },
  {
    slug: "kaist",
    name: "KAIST",
    countrySlug: "korea",
    city: "Daejeon",
    tier: "Tier 1",
    overview:
      "Science/tech institute with strong engineering and CS; often appealing for research-oriented STEM applicants.",
    overviewBlocks: [
      "KAIST is often considered a top STEM-focused option in Korea, with strong engineering/CS emphasis and research culture.",
      "Admissions for internationals can be holistic, with strong value placed on academic readiness and evidence of STEM strength.",
    ],
    strengths: ["STEM focus", "Research culture", "Engineering/CS strength"],
    employerReputationNote:
      "Strong STEM brand recognition.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Mixed; many STEM courses in English, but verify by programme",
    keyPoints: ["STEM-focused environment"],
    recommendedMajors: ["CS", "Engineering"],
    scholarshipOverview: "Scholarships can be strong; verify official pages.",
    scholarships: [],
    deadlines: [
      {
        id: "kaist-regular-window",
        type: "Regular",
        label: "Regular window",
        dateDisplay: "2025-11-06 → 2026-01-06 (KST)",
        startDateISO: "2025-11-06T00:00:00+09:00",
        endDateISO: "2026-01-06T23:59:59+09:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Often considered a strong STEM fit; verify language and programme structure."],
    verificationNotes: [],
    tags: ["Korea", "Tier 1", "holistic", "CS", "Engineering"],
    sources: [
      { label: "KAIST international admissions", verificationStatus: "verified" },
    ],
    recommender: {
      minFinalAttestatGPA: 4.8,
      minSATTotal: 1450,
      minSATMath: 760,
      emphasizesOlympiads: true,
      strongForMajors: ["CS", "Engineering"],
      generousScholarships: true,
      englishOnlyFriendly: true,
      notes: "Great for strong STEM profiles; verify exact scholarship details.",
    },
  },
  {
    slug: "unist",
    name: "UNIST",
    countrySlug: "korea",
    city: "Ulsan",
    tier: "Tier 2",
    overview:
      "Science/tech-focused institute; admissions and deadlines vary by cycle.",
    overviewBlocks: [
      "UNIST can be a strong fit for STEM-focused applicants, but international admissions timelines and conditions vary by year.",
    ],
    strengths: ["STEM focus", "Research orientation"],
    employerReputationNote: "Known as a science/tech institute.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Mixed; verify by programme",
    keyPoints: ["Confirm deadlines on official pages"],
    recommendedMajors: ["Engineering", "CS"],
    scholarshipOverview: "Scholarships may exist; verify.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Treat deadlines as unknown until confirmed."],
    verificationNotes: [],
    tags: ["Korea", "Tier 2", "holistic"],
    sources: [{ label: "UNIST admissions", verificationStatus: "needs-check" }],
    recommender: {
      strongForMajors: ["Engineering", "CS"],
      notes: "Deadlines unknown in this dataset; confirm official schedule.",
    },
  },
  {
    slug: "dgist",
    name: "DGIST",
    countrySlug: "korea",
    city: "Daegu",
    tier: "Tier 2",
    overview: "Science/tech institute; deadlines not listed in this dataset.",
    overviewBlocks: [
      "DGIST is a science/technology institute. Treat admissions timelines as verify-first because they can change by year.",
    ],
    strengths: ["STEM focus"],
    employerReputationNote: "Science/tech institute brand.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Mixed; verify by programme",
    keyPoints: ["Deadlines unknown"],
    recommendedMajors: ["Engineering", "CS"],
    scholarshipOverview: "Verify scholarships on official pages.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["No deadline data stored; confirm official timeline."],
    verificationNotes: [],
    tags: ["Korea", "Tier 2"],
    sources: [{ label: "DGIST admissions", verificationStatus: "needs-check" }],
    recommender: {
      strongForMajors: ["Engineering", "CS"],
      notes: "Deadline unknown in dataset.",
    },
  },
  {
    slug: "gist",
    name: "GIST",
    countrySlug: "korea",
    city: "Gwangju",
    tier: "Tier 2",
    overview:
      "Science/tech institute. Included with no deadline data (deadlineUnknown=true).",
    overviewBlocks: [
      "GIST is included in this navigator, but per project rule we keep no deadline data here.",
      "Use the official admissions pages to confirm timelines and requirements.",
    ],
    strengths: ["STEM focus"],
    employerReputationNote: "Science/tech institute brand.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Mixed; verify by programme",
    keyPoints: ["Deadline data intentionally not stored"],
    recommendedMajors: ["Engineering", "CS"],
    scholarshipOverview: "Verify scholarships officially.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["No deadlines stored; confirm official timeline."],
    verificationNotes: [],
    tags: ["Korea", "Tier 2"],
    sources: [{ label: "GIST admissions", verificationStatus: "needs-check" }],
    recommender: {
      strongForMajors: ["Engineering", "CS"],
      notes: "No deadline data included by design.",
    },
  },

  // Japan
  {
    slug: "utokyo-peak",
    name: "The University of Tokyo (PEAK)",
    countrySlug: "japan",
    city: "Tokyo",
    tier: "Tier 1",
    overview:
      "Elite research university; PEAK is an English-taught undergraduate track with competitive holistic admissions.",
    overviewBlocks: [
      "UTokyo is Japan’s most recognized research university. PEAK is an international undergraduate programme with English-taught pathways.",
      "Admissions are competitive and document requirements can be strict—plan translations and timelines early.",
    ],
    strengths: ["Elite research brand", "Strong academic culture"],
    employerReputationNote: "Top-tier academic brand in Japan and globally.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English (PEAK track); verify details",
    keyPoints: ["Competitive holistic admissions"],
    recommendedMajors: ["Engineering", "Other"],
    scholarshipOverview: "Scholarships vary; verify official pages.",
    scholarships: [],
    deadlines: [
      {
        id: "utokyo-peak-window",
        type: "Regular",
        label: "Application window",
        dateDisplay: "2025-11-11 → 2025-12-09 (JST)",
        startDateISO: "2025-11-11T00:00:00+09:00",
        endDateISO: "2025-12-09T23:59:59+09:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Treat as reach; verify programme-specific requirements."],
    verificationNotes: [],
    tags: ["Japan", "Tier 1", "holistic"],
    sources: [{ label: "UTokyo PEAK admissions", verificationStatus: "verified" }],
    recommender: {
      strongForMajors: ["Engineering", "Other"],
      notes: "Highly selective.",
    },
  },
  {
    slug: "nagoya-g30",
    name: "Nagoya University (G30)",
    countrySlug: "japan",
    city: "Nagoya",
    tier: "Tier 2",
    overview:
      "Public research university with G30 English-taught programmes; admissions are holistic.",
    overviewBlocks: [
      "Nagoya G30 offers English-taught tracks; processes can be document-heavy.",
      "Verify major-level requirements and timelines on official pages.",
    ],
    strengths: ["Research university", "English-taught options via G30"],
    employerReputationNote: "Well-known Japanese research university.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English (G30); verify by major",
    keyPoints: ["Check round-specific requirements"],
    recommendedMajors: ["Engineering", "Other"],
    scholarshipOverview: "Scholarships vary; verify.",
    scholarships: [],
    deadlines: [
      {
        id: "nagoya-g30-round1",
        type: "Regular",
        label: "1st round deadline",
        dateDisplay: "2025-12-03 16:00 (JST)",
        dateISO: "2025-12-03T16:00:00+09:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify whether your major requires additional tests/interviews."],
    verificationNotes: [],
    tags: ["Japan", "Tier 2", "holistic"],
    sources: [{ label: "Nagoya University G30", verificationStatus: "verified" }],
    recommender: {
      strongForMajors: ["Engineering", "Other"],
      notes: "Good option if you want English-taught Japan track.",
    },
  },
  {
    slug: "kuas",
    name: "Kyoto University of Advanced Science (KUAS)",
    countrySlug: "japan",
    city: "Kyoto",
    tier: "Other",
    overview:
      "English-taught STEM pathways with multiple application rounds; verify round fit and requirements.",
    overviewBlocks: [
      "KUAS is often considered for English-taught STEM options in Japan with multiple rounds.",
      "Because programmes and rounds can differ, verify the exact deadline for your intended intake.",
    ],
    strengths: ["Multiple rounds", "English-taught STEM option"],
    employerReputationNote: "Employer reputation varies by programme (needs-check).",
    admissionsStyle: "holistic",
    languageOfInstruction: "English (programme-dependent)",
    keyPoints: ["Multiple rounds; no late-round stored"],
    recommendedMajors: ["Engineering", "CS"],
    scholarshipOverview: "Scholarship options vary; verify.",
    scholarships: [],
    deadlines: [
      {
        id: "kuas-round1",
        type: "Regular",
        label: "Round 1",
        dateDisplay: "2026-01-16 (JST)",
        dateISO: "2026-01-16T23:59:59+09:00",
        verificationStatus: "verified",
      },
      {
        id: "kuas-round2",
        type: "Regular",
        label: "Round 2",
        dateDisplay: "2026-04-03 (JST)",
        dateISO: "2026-04-03T23:59:59+09:00",
        verificationStatus: "verified",
      },
      {
        id: "kuas-round3",
        type: "Regular",
        label: "Round 3",
        dateDisplay: "2026-05-08 (JST)",
        dateISO: "2026-05-08T23:59:59+09:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify whether later rounds impact scholarship consideration (needs-check)."],
    verificationNotes: [],
    tags: ["Japan", "holistic"],
    sources: [{ label: "KUAS admissions", verificationStatus: "verified" }],
    recommender: {
      strongForMajors: ["Engineering", "CS"],
      notes: "Multiple rounds available.",
    },
  },

  // China (Mainland) — deadlines unknown unless provided
  {
    slug: "tsinghua",
    name: "Tsinghua University",
    countrySlug: "china",
    city: "Beijing",
    tier: "Tier 1",
    overview: "Elite university; deadlines and routes vary for internationals.",
    overviewBlocks: [
      "Tsinghua is an elite option with multiple admissions pathways. Treat deadlines as unknown here unless you confirm the official international schedule.",
    ],
    strengths: ["Elite brand", "Strong STEM"],
    employerReputationNote: "Strong global and domestic prestige.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Chinese + some English-taught tracks (verify)",
    keyPoints: ["Deadlines vary by route"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview: "Scholarships exist but vary by programme.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Confirm whether your intended programme is Chinese- or English-medium."],
    verificationNotes: [],
    tags: ["China", "Tier 1"],
    sources: [{ label: "Tsinghua international admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["Engineering", "CS", "Other"], notes: "Deadlines unknown." },
  },
  {
    slug: "peking",
    name: "Peking University",
    countrySlug: "china",
    city: "Beijing",
    tier: "Tier 1",
    overview: "Elite university; international deadlines vary by pathway.",
    overviewBlocks: ["Deadlines not stored in this dataset; verify official schedule."],
    strengths: ["Elite brand"],
    employerReputationNote: "Strong prestige.",
    admissionsStyle: "holistic",
    languageOfInstruction: "Chinese + some English tracks (verify)",
    keyPoints: ["Verify route"],
    recommendedMajors: ["Other", "CS", "Engineering"],
    scholarshipOverview: "Varies by programme.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Language planning matters."],
    verificationNotes: [],
    tags: ["China", "Tier 1"],
    sources: [{ label: "Peking University admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["Other", "CS", "Engineering"], notes: "Deadlines unknown." },
  },
  {
    slug: "westlake",
    name: "Westlake University",
    countrySlug: "china",
    city: "Hangzhou",
    tier: "Other",
    overview: "Research-oriented university; admissions timelines vary.",
    overviewBlocks: ["Deadlines not stored; verify official schedule."],
    strengths: ["Research orientation (needs-check)"],
    employerReputationNote: "Emerging institution; employer perception varies (needs-check).",
    admissionsStyle: "holistic",
    languageOfInstruction: "English-taught options may exist (needs-check)",
    keyPoints: ["Verify admissions route"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Confirm programme language and scholarship details."],
    verificationNotes: [],
    tags: ["China"],
    sources: [{ label: "Westlake admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["Engineering", "CS", "Other"], notes: "Deadlines unknown." },
  },
  {
    slug: "cuhk-shenzhen",
    name: "The Chinese University of Hong Kong, Shenzhen (CUHK-Shenzhen)",
    countrySlug: "china",
    city: "Shenzhen",
    tier: "Other",
    overview: "Joint campus option; deadlines vary by programme.",
    overviewBlocks: ["Deadlines not stored in this dataset; verify official schedule."],
    strengths: ["Shenzhen location"],
    employerReputationNote: "Employer perception depends on market and programme (needs-check).",
    admissionsStyle: "mixed",
    languageOfInstruction: "Mixed (verify)",
    keyPoints: ["Verify deadlines"],
    recommendedMajors: ["CS", "Engineering", "Other"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Verify language and internship environment."],
    verificationNotes: [],
    tags: ["China"],
    sources: [{ label: "CUHK Shenzhen admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["CS", "Engineering", "Other"], notes: "Deadlines unknown." },
  },
  {
    slug: "hkust-guangzhou",
    name: "HKUST (Guangzhou)",
    countrySlug: "china",
    city: "Guangzhou",
    tier: "Other",
    overview:
      "Newer campus with graduate-heavy focus (needs-check); undergraduate options and deadlines vary.",
    overviewBlocks: [
      "HKUST Guangzhou is often described as graduate-heavy; treat undergraduate availability as needs-check unless confirmed on official pages.",
    ],
    strengths: ["STEM focus (needs-check)"],
    employerReputationNote: "Emerging campus; verify programme outcomes.",
    admissionsStyle: "unknown",
    languageOfInstruction: "Mixed (needs-check)",
    keyPoints: ["Deadlines unknown"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Confirm whether undergraduate admissions exist for your track."],
    verificationNotes: [],
    tags: ["China"],
    sources: [{ label: "HKUST Guangzhou", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["Engineering", "CS", "Other"], notes: "Deadlines unknown." },
  },
  {
    slug: "cityu-dg",
    name: "City University of Hong Kong (Dongguan) / CityU DG",
    countrySlug: "china",
    city: "Dongguan",
    tier: "Other",
    overview:
      "Joint/branch option with a listed regular deadline in this dataset.",
    overviewBlocks: [
      "CityU DG is included as a China-based option. Verify programme language, recognition, and internship environment based on your major.",
    ],
    strengths: ["Potential alternative pathway"],
    employerReputationNote: "Employer perception varies (needs-check).",
    admissionsStyle: "mixed",
    languageOfInstruction: "Mixed (verify)",
    keyPoints: ["Confirm programme specifics"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "cityu-dg-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-03-31 (Beijing Time)",
        dateISO: "2026-03-31T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Treat as needs-check for recognition and outcomes; verify official materials."],
    verificationNotes: [],
    tags: ["China"],
    sources: [{ label: "CityU DG admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Engineering", "CS", "Other"], notes: "Verify fit." },
  },
  {
    slug: "uic",
    name: "BNU-HKBU United International College (UIC)",
    countrySlug: "china",
    city: "Zhuhai",
    tier: "Other",
    overview: "Joint institute; deadlines not stored here.",
    overviewBlocks: ["Deadlines unknown in this dataset; verify official schedule."],
    strengths: ["International-style curriculum (needs-check)"],
    employerReputationNote: "Varies by programme (needs-check).",
    admissionsStyle: "mixed",
    languageOfInstruction: "English-heavy (needs-check)",
    keyPoints: ["Verify programme language"],
    recommendedMajors: ["Other", "CS"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Confirm recognition and degree structure."],
    verificationNotes: [],
    tags: ["China"],
    sources: [{ label: "UIC admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["Other", "CS"], notes: "Deadlines unknown." },
  },
  {
    slug: "unnc",
    name: "University of Nottingham Ningbo China (UNNC)",
    countrySlug: "china",
    city: "Ningbo",
    tier: "Other",
    overview:
      "UK-linked joint campus option; deadline included in this dataset.",
    overviewBlocks: [
      "UNNC can be considered if you want a more international campus environment in China. Verify programme language and internship access expectations.",
    ],
    strengths: ["International campus environment"],
    employerReputationNote: "Varies by market; verify.",
    admissionsStyle: "mixed",
    languageOfInstruction: "English-heavy (verify)",
    keyPoints: ["Verify programme fit"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "unnc-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-06-30 (Beijing Time)",
        dateISO: "2026-06-30T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify whether scholarship consideration depends on earlier submission (needs-check)."],
    verificationNotes: [],
    tags: ["China"],
    sources: [{ label: "UNNC admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Engineering", "CS", "Other"], notes: "Deadline listed; verify programme." },
  },
  {
    slug: "nyu-shanghai",
    name: "NYU Shanghai",
    countrySlug: "china",
    city: "Shanghai",
    tier: "Other",
    overview:
      "US-linked campus with multiple decision plans; deadlines included in this dataset.",
    overviewBlocks: [
      "NYU Shanghai can be a strong fit if you want a US-style curriculum in China. Verify majors, financial aid rules, and language environment.",
    ],
    strengths: ["US-style education model"],
    employerReputationNote: "Employer perception varies; verify.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English-heavy (verify)",
    keyPoints: ["Multiple plans"],
    recommendedMajors: ["CS", "Other", "Engineering"],
    scholarshipOverview: "Aid/scholarships vary; verify.",
    scholarships: [],
    deadlines: [
      {
        id: "nyush-ed1",
        type: "Early",
        label: "ED1",
        dateDisplay: "2025-11-01",
        dateISO: "2025-11-01T23:59:59+08:00",
        verificationStatus: "verified",
      },
      {
        id: "nyush-ed2",
        type: "Early",
        label: "ED2",
        dateDisplay: "2026-01-01",
        dateISO: "2026-01-01T23:59:59+08:00",
        verificationStatus: "verified",
      },
      {
        id: "nyush-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-01-05",
        dateISO: "2026-01-05T23:59:59+08:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify financial aid policy for internationals."],
    verificationNotes: [],
    tags: ["China", "holistic"],
    sources: [{ label: "NYU Shanghai admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["CS", "Other", "Engineering"], notes: "Competitive." },
  },

  // UAE
  {
    slug: "nyuad",
    name: "NYU Abu Dhabi",
    countrySlug: "uae",
    city: "Abu Dhabi",
    tier: "Tier 1",
    overview:
      "Highly selective liberal arts + research university with strong financial aid for many admitted students.",
    overviewBlocks: [
      "NYUAD is one of the most selective options in the region, often attractive because of strong aid packages and a global cohort.",
      "Admissions are holistic and writing/fit can matter significantly.",
    ],
    strengths: ["Strong aid reputation (verify year-to-year)", "Global cohort"],
    employerReputationNote: "Strong NYU brand; outcomes vary by field.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: ["Highly selective"],
    recommendedMajors: ["Other", "CS", "Engineering"],
    scholarshipOverview: "Aid packages vary; verify.",
    scholarships: [],
    deadlines: [
      {
        id: "nyuad-ed1",
        type: "Early",
        label: "ED1",
        dateDisplay: "2025-11-01",
        dateISO: "2025-11-01T23:59:59+04:00",
        verificationStatus: "verified",
      },
      {
        id: "nyuad-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-01-05",
        dateISO: "2026-01-05T23:59:59+04:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Treat as high reach; verify aid policy for your cohort."],
    verificationNotes: [],
    tags: ["UAE", "Tier 1", "holistic"],
    sources: [{ label: "NYU Abu Dhabi admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Other", "CS", "Engineering"], notes: "Extremely selective." },
  },
  {
    slug: "aus",
    name: "American University of Sharjah (AUS)",
    countrySlug: "uae",
    city: "Sharjah",
    tier: "Tier 2",
    overview:
      "US-style university with engineering/business options; deadlines in this dataset follow two periods.",
    overviewBlocks: [
      "AUS is a common UAE option with an American-style structure. Verify programme-specific requirements and scholarship rules.",
      "Some applicants claim AUS focuses more on extracurriculars than SAT; treat as needs-check unless confirmed.",
    ],
    strengths: ["US-style curriculum", "Regional option"],
    employerReputationNote: "Regional recognition; verify by major.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: ["Multiple periods"],
    recommendedMajors: ["Engineering", "CS", "Other"],
    scholarshipOverview: "Scholarships vary.",
    scholarships: [],
    deadlines: [
      {
        id: "aus-period1",
        type: "Regular",
        label: "Period 1",
        dateDisplay: "2025-10-13 → 2026-01-08",
        startDateISO: "2025-10-13T00:00:00+04:00",
        endDateISO: "2026-01-08T23:59:59+04:00",
        verificationStatus: "verified",
      },
      {
        id: "aus-final",
        type: "Regular",
        label: "Final",
        dateDisplay: "2026-05-21",
        dateISO: "2026-05-21T23:59:59+04:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify scholarship timelines; earlier submission may matter (needs-check)."],
    verificationNotes: [],
    tags: ["UAE", "Tier 2"],
    sources: [{ label: "AUS admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Engineering", "CS", "Other"], notes: "Verify programme fit." },
  },
  {
    slug: "khalifa",
    name: "Khalifa University",
    countrySlug: "uae",
    city: "Abu Dhabi",
    tier: "Tier 1",
    overview:
      "Flagship technical university with strong engineering; scholarships can be substantial (verify details).",
    overviewBlocks: [
      "Khalifa University is often considered a top UAE technical option, especially for engineering-heavy tracks.",
      "Claims about maximum scholarship being full tuition should be treated as needs-check unless confirmed.",
    ],
    strengths: ["Engineering focus", "Strong facilities (needs-check)"],
    employerReputationNote: "Strong in UAE technical ecosystem.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English (verify)",
    keyPoints: ["Verify scholarship details"],
    recommendedMajors: ["Engineering", "CS"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "khalifa-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-03-02",
        dateISO: "2026-03-02T23:59:59+04:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify whether the programme is undergraduate vs graduate-focused."],
    verificationNotes: [],
    tags: ["UAE", "Tier 1"],
    sources: [{ label: "Khalifa University admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Engineering", "CS"], notes: "Verify scholarship rules." },
  },
  {
    slug: "mbzuai",
    name: "MBZUAI",
    countrySlug: "uae",
    city: "Abu Dhabi",
    tier: "Tier 1",
    overview:
      "AI-focused institution; treat undergraduate availability and SAT weighting claims as needs-check.",
    overviewBlocks: [
      "MBZUAI is AI-focused. Many public discussions are graduate-heavy; confirm whether your intended track is undergraduate.",
      "Claims like “SAT Math matters most; RW less important; great conditions” should be treated as needs-check unless confirmed.",
    ],
    strengths: ["AI focus"],
    employerReputationNote: "Emerging; verify outcomes.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English (verify)",
    keyPoints: ["Verify track level"],
    recommendedMajors: ["CS", "Engineering"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "mbzuai-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-04-30",
        dateISO: "2026-04-30T23:59:59+04:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Confirm whether this is undergraduate-eligible for your case (needs-check)."],
    verificationNotes: [],
    tags: ["UAE"],
    sources: [{ label: "MBZUAI admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["CS", "Engineering"], notes: "Verify track level." },
  },

  // Qatar
  {
    slug: "qatar-university",
    name: "Qatar University",
    countrySlug: "qatar",
    city: "Doha",
    tier: "Tier 2",
    overview: "National university; deadline listed for international scholarship in this dataset.",
    overviewBlocks: ["Qatar University is a major national option; verify programme language and scholarship details."],
    strengths: ["Local flagship"],
    employerReputationNote: "Strong local recognition.",
    admissionsStyle: "mixed",
    languageOfInstruction: "Mixed; verify",
    keyPoints: ["International scholarship deadline listed"],
    recommendedMajors: ["Other", "CS", "Finance"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "qu-scholarship",
        type: "Early",
        label: "Intl scholarship deadline",
        dateDisplay: "2025-10-22",
        dateISO: "2025-10-22T23:59:59+03:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify language of instruction by major."],
    verificationNotes: [],
    tags: ["Qatar"],
    sources: [{ label: "Qatar University admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Other", "CS", "Finance"], notes: "Verify by programme." },
  },
  {
    slug: "northwestern-qatar",
    name: "Northwestern University in Qatar",
    countrySlug: "qatar",
    city: "Doha",
    tier: "Tier 1",
    overview: "US branch campus; deadline listed in this dataset.",
    overviewBlocks: ["Northwestern Qatar is known for media/communication focus; verify programme fit."],
    strengths: ["Media/communications"],
    employerReputationNote: "Strong branch-campus brand; outcomes vary by field.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: ["Branch campus holistic admissions"],
    recommendedMajors: ["Other"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "nwq-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-01-15",
        dateISO: "2026-01-15T23:59:59+03:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Small cohort; verify scholarship and aid policies."],
    verificationNotes: [],
    tags: ["Qatar", "holistic"],
    sources: [{ label: "Northwestern Qatar admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Other"], notes: "Holistic branch campus." },
  },
  {
    slug: "georgetown-qatar",
    name: "Georgetown University in Qatar",
    countrySlug: "qatar",
    city: "Doha",
    tier: "Tier 1",
    overview: "US branch campus with IR/politics strengths; deadline listed.",
    overviewBlocks: ["Georgetown Qatar is often considered for IR/politics; verify curriculum and aid."],
    strengths: ["International relations / politics"],
    employerReputationNote: "Strong brand; verify outcomes by region.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: ["Verify aid policies"],
    recommendedMajors: ["Other", "Finance"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "gtq-regular",
        type: "Regular",
        label: "Regular",
        dateDisplay: "2026-02-01",
        dateISO: "2026-02-01T23:59:59+03:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Verify major availability and aid."],
    verificationNotes: [],
    tags: ["Qatar", "holistic"],
    sources: [{ label: "Georgetown Qatar admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Other", "Finance"], notes: "Holistic." },
  },
  {
    slug: "hbku",
    name: "HBKU",
    countrySlug: "qatar",
    city: "Doha",
    tier: "Other",
    overview: "Included with deadlineUnknown=true (verify official schedule).",
    overviewBlocks: ["HBKU deadlines are not stored in this dataset; verify official pages."],
    strengths: ["Varies"],
    employerReputationNote: "Varies.",
    admissionsStyle: "unknown",
    languageOfInstruction: "Mixed (verify)",
    keyPoints: ["Deadline unknown"],
    recommendedMajors: ["Other", "Engineering", "CS"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Confirm whether intended programme is undergraduate."],
    verificationNotes: [],
    tags: ["Qatar"],
    sources: [{ label: "HBKU admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["Other", "Engineering", "CS"], notes: "Deadline unknown." },
  },
  {
    slug: "cmu-qatar",
    name: "Carnegie Mellon University in Qatar",
    countrySlug: "qatar",
    city: "Doha",
    tier: "Tier 1",
    overview: "Branch campus known for CS; deadlineUnknown=true in this dataset.",
    overviewBlocks: ["CMU Qatar is often discussed for CS, but deadlines are not stored here; verify official schedule."],
    strengths: ["CS"],
    employerReputationNote: "Strong CMU brand.",
    admissionsStyle: "holistic",
    languageOfInstruction: "English",
    keyPoints: ["Deadline unknown"],
    recommendedMajors: ["CS"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [],
    deadlineUnknown: true,
    notesForCentralAsia: ["Verify aid policy and deadlines."],
    verificationNotes: [],
    tags: ["Qatar", "CS"],
    sources: [{ label: "CMU Qatar admissions", verificationStatus: "needs-check" }],
    recommender: { strongForMajors: ["CS"], notes: "Deadlines unknown." },
  },

  // Saudi Arabia
  {
    slug: "kfupm",
    name: "KFUPM",
    countrySlug: "saudi-arabia",
    city: "Dhahran",
    tier: "Tier 1",
    overview:
      "Top technical university with a SAT-track registration window listed in this dataset.",
    overviewBlocks: [
      "KFUPM is a strong engineering/energy-oriented option. Admissions can include a defined “SAT track” window—treat it as a specific application route for applicants submitting SAT.",
      "Confirm exact eligibility, required documents, and whether other tracks exist for your profile.",
    ],
    strengths: ["Engineering and energy ecosystem"],
    employerReputationNote: "Strong technical brand in the region.",
    admissionsStyle: "scholastic",
    languageOfInstruction: "Mixed (verify)",
    keyPoints: ["SAT track window listed"],
    recommendedMajors: ["Engineering", "CS"],
    scholarshipOverview: "Varies.",
    scholarships: [],
    deadlines: [
      {
        id: "kfupm-sat-track",
        type: "Regular",
        label: "SAT track registration window",
        dateDisplay: "2026-02-01 → 2026-02-15",
        startDateISO: "2026-02-01T00:00:00+03:00",
        endDateISO: "2026-02-15T23:59:59+03:00",
        verificationStatus: "verified",
      },
    ],
    deadlineUnknown: false,
    notesForCentralAsia: ["Confirm programme language and scholarship details."],
    verificationNotes: [],
    tags: ["Saudi Arabia", "Tier 1"],
    sources: [{ label: "KFUPM admissions", verificationStatus: "verified" }],
    recommender: { strongForMajors: ["Engineering", "CS"], notes: "Verify track definition." },
  },
];

export const universitiesBySlug = new Map(
  universities.map((u) => [u.slug, u]),
);


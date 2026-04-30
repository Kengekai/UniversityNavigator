import type { MajorCategory, VerificationNote } from "./shared";

export interface Country {
  slug: string;
  name: string;
  region: "East Asia" | "Southeast Asia" | "Middle East";
  summary: string;
  overviewBlocks?: string[];
  recommendedMajors: MajorCategory[];
  languageEnvironment?: string[];
  applicationCulture?: string[];
  typicalOpportunities?: string[];
  keyPoints: string[];
  notesForCentralAsia: string[];
  verificationNotes: VerificationNote[];
}

export const countries: Country[] = [
  {
    slug: "hong-kong",
    name: "Hong Kong",
    region: "East Asia",
    summary:
      "Highly recommended hub with industry‑focused universities, many hackathons and internships, and strong fintech / CS ecosystems.",
    overviewBlocks: [
      "Hong Kong is a high-signal destination for Kazakhstan and Central Asia applicants because the ecosystem is compact and opportunity-dense: internships, hackathons, and campus recruiting are common, and many programmes are designed with industry outcomes in mind.",
      "A practical way to think about the landscape is by employer perception tiers. Tier 1 (HKU, HKUST, CUHK) is typically more holistic and portfolio-sensitive, while Tier 2 (CityU, PolyU, HKBU) tends to be more threshold-driven and, in some years, applicants report clearer scholarship bands.",
      "If you are targeting CS / Finance / FinTech, Hong Kong is often a strong match because coursework and student clubs frequently connect to real projects. However, exact scholarship rules and language-waiver policies vary by university and programme and should be treated as items to verify.",
    ],
    recommendedMajors: ["CS", "Finance"],
    languageEnvironment: [
      "Many undergraduate programmes are English-medium, especially those marketed to international applicants.",
      "Daily life is bilingual (Cantonese + English); knowing basic Cantonese can help socially, but it is not always required for classroom success.",
    ],
    applicationCulture: [
      "Tier 1 universities often use holistic review and may weigh essays, activities, and context alongside academics.",
      "Tier 2 universities are frequently described as more scholastic/threshold-based, especially for scholarship decisions (needs-check).",
    ],
    typicalOpportunities: [
      "Internships during term time and summer are common; students often combine coursework with part-time experiences.",
      "Hackathons, fintech events, and university incubators are visible, especially around CS/engineering and business communities.",
    ],
    keyPoints: [
      "Many universities often accept national exams like UNT and NIS external assessments (verify per university).",
      "High density of internships, hackathons, and fintech opportunities.",
      "Tier 1 universities (HKU, HKUST, CUHK) have strong local employer prestige and mainly holistic admissions.",
      "Tier 2 universities (CityU, PolyU, HKBU) are more scholastic / threshold‑based and often offer generous scholarships.",
      "Final Attestat GPA and olympiad results (especially for HKUST) are important signals.",
    ],
    notesForCentralAsia: [
      "Kazakhstan and Central Asia applicants are visible in CS and Finance; profiles with strong Attestat + olympiads do particularly well.",
      "You may be able to waive IELTS if SAT Reading & Writing meets certain thresholds, but this varies by university and must be confirmed.",
    ],
    verificationNotes: [
      {
        text: "Acceptance of UNT / NIS external assessments and IELTS waivers varies by university and programme.",
        status: "needs-check",
      },
    ],
  },
  {
    slug: "korea",
    name: "Korea",
    region: "East Asia",
    summary:
      "Research‑oriented universities that are especially strong for engineering and applied sciences, with holistic admissions for many international tracks.",
    overviewBlocks: [
      "Korea can be an excellent choice if you want a research-oriented STEM ecosystem. Many universities have strong labs, structured engineering curricula, and clear pathways into graduate study or R&D-style careers.",
      "International admissions are often holistic for top universities, but the exact balance between grades, tests, and activities differs by institution. SAT performance is commonly treated as a useful signal, especially for engineering and CS, but it is not always sufficient on its own.",
      "Language fit matters: even when programmes have English-taught tracks, Korean skills can significantly expand your options for internships, lab life, and day-to-day integration.",
    ],
    recommendedMajors: ["Engineering", "CS"],
    languageEnvironment: [
      "Many core undergraduate courses are Korean-medium; English-taught options exist but can be limited by major.",
      "Korean language ability tends to matter more for internships and social integration than for simply meeting classroom requirements.",
    ],
    applicationCulture: [
      "Many international tracks lean holistic, with emphasis on academic readiness and fit.",
      "Some science/tech institutes may feel more metrics-driven in practice for STEM-heavy profiles (needs-check).",
    ],
    typicalOpportunities: [
      "Strong lab/research culture; motivated undergraduates can sometimes join research groups early.",
      "Internships are available, but language and visa details can influence access—verify by university and major.",
    ],
    keyPoints: [
      "Many universities are research‑heavy with strong engineering and science programmes.",
      "SAT and overall academics matter; most top places use holistic admissions for internationals.",
      "Conditional‑offer style schemes are less common than in Hong Kong; admission formats differ by university.",
    ],
    notesForCentralAsia: [
      "Central Asia applicants are especially present in engineering and CS tracks at KAIST and some science/tech institutes.",
      "Korean language skills significantly improve campus life and internship access over time.",
    ],
    verificationNotes: [
      {
        text: "Claims about UNIST/DGIST/GIST being particularly popular among Central Asia applicants are anecdotal.",
        status: "unverified",
      },
    ],
  },
  {
    slug: "japan",
    name: "Japan",
    region: "East Asia",
    summary:
      "Selective universities with holistic admissions and fewer grants compared to Hong Kong or Korea, especially for English‑taught CS.",
    overviewBlocks: [
      "Japan is attractive for students who value strong academic culture and structured programmes, but scholarships for internationals can be more limited than Hong Kong or some Korean options.",
      "English-taught tracks exist (especially via specific international programmes), yet many of the strongest CS/engineering pathways are still Japanese-medium. Treat language planning as part of your application strategy, not an afterthought.",
      "Application processes can feel strict and document-heavy, and timelines vary widely by programme. Because details differ significantly across universities and tracks, always confirm deadlines and document requirements on the official pages.",
    ],
    recommendedMajors: ["Engineering", "Other"],
    languageEnvironment: [
      "Japanese-medium education unlocks more programmes and campus opportunities.",
      "English-taught programmes are a subset and may be concentrated in specific tracks/colleges.",
    ],
    applicationCulture: [
      "International programmes are usually holistic and motivation/fit can matter.",
      "Processes can be formal: pay attention to document formats, translations, and submission steps.",
    ],
    typicalOpportunities: [
      "Research opportunities exist but can be programme-dependent; verify faculty/lab access policies.",
      "Internships can be strong for Japanese speakers; English-only students may have fewer options.",
    ],
    keyPoints: [
      "Scholarships exist but are generally fewer and more competitive.",
      "Fully English‑taught CS majors are relatively rare; many strong programmes are Japanese‑taught.",
      "Admissions into international programmes are holistic with an emphasis on fit and motivation.",
    ],
    notesForCentralAsia: [
      "Learning Japanese opens many more degree and scholarship options.",
      "Campus communities may have fewer Central Asia students than Hong Kong or Korea.",
    ],
    verificationNotes: [],
  },
  {
    slug: "china",
    name: "China (Mainland)",
    region: "East Asia",
    summary:
      "Large system with many Chinese‑taught programmes; English‑medium tracks and joint campuses can be good options if you are careful about language fit.",
    overviewBlocks: [
      "China has a huge range of options: elite universities, newer private research universities, and multiple international joint campuses. The best fit often depends on your language comfort and whether you want an environment that feels local or international.",
      "Language is the biggest practical lever. Chinese-medium programmes can provide deeper integration and often broader major choice, while English-medium joint campuses can be more accessible but may limit internship access unless you build Chinese skills.",
      "Some mainland China universities may require a CSCA-style exam (and exemption routes can exist), but requirements differ by province and institution and can change. In this app, the listed universities are treated as not requiring CSCA; still verify requirements for your specific programme and intake on official pages.",
    ],
    recommendedMajors: ["Engineering", "CS", "Other"],
    languageEnvironment: [
      "Many programmes are Chinese-medium; English-medium programmes exist, especially at joint campuses.",
      "Internships, competitions, and daily life are significantly easier with Chinese skills.",
    ],
    applicationCulture: [
      "Admissions pathways vary: some are scholarship-driven, some are exam-driven, and some use holistic review depending on campus and programme.",
      "Treat document requirements and exam requirements as institution-specific and confirm on official pages.",
    ],
    typicalOpportunities: [
      "Strong STEM ecosystems and large-scale tech industry presence in many cities.",
      "Opportunities can be abundant but language and local networks affect access.",
    ],
    keyPoints: [
      "Most programmes are in Chinese; daily life and internships are much easier if you invest in the language.",
      "Some provinces and universities use a CSCA‑style exam; details and coverage evolve over time.",
      "Elite universities and joint institutes may admit internationals via routes that do not always require CSCA.",
      "There are several international branch campuses and joint programmes with English‑taught degrees.",
    ],
    notesForCentralAsia: [
      "Without Chinese, some students find it harder to access local internships or competitions; English‑only programmes partly mitigate this.",
      "Scholarship intensity and workload vary a lot between universities and majors.",
    ],
    verificationNotes: [
      {
        text: "Rules around CSCA requirements and exemptions change; always confirm with official university information.",
        status: "needs-check",
      },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "Southeast Asia",
    summary:
      "Ultra‑competitive hub (NUS, NTU) with world‑class teaching and selective scholarship schemes, best suited to very strong portfolios.",
    overviewBlocks: [
      "Singapore is a top-tier choice if your profile is extremely strong academically and you want an ecosystem with excellent teaching, strong recruiting, and a very competitive peer group.",
      "For scholarships, there can be additional complexity: some awards may involve service obligations or work bonds, and availability varies by year and programme (needs-check unless confirmed by the official scholarship page).",
      "If you are choosing between Singapore and Hong Kong/Korea, a practical consideration is risk: Singapore can be higher-bar and lower-forgiveness, while Hong Kong Tier 2 or some Korean options may offer a better balance of competitiveness vs scholarship probability for some applicants.",
    ],
    recommendedMajors: ["CS", "Engineering", "Finance"],
    languageEnvironment: [
      "English is the main language of instruction for many programmes; daily life is multilingual but English-friendly.",
      "The environment is highly international, but academic expectations are strict.",
    ],
    applicationCulture: [
      "Admissions are competitive and can reward both academics and demonstrated impact (projects, olympiads, leadership).",
      "Scholarship decisions can be separate from admission decisions; always verify the timeline.",
    ],
    typicalOpportunities: [
      "Strong recruiting environment, especially for CS/engineering and business-related roles.",
      "Internships and structured career services are common; competition for top roles is high.",
    ],
    keyPoints: [
      "Admissions are extremely competitive; a serious portfolio (projects, olympiads, leadership) is crucial.",
      "Major scholarships are often tied to service obligations or work bonds.",
      "Teaching quality is exceptionally high, but the number of generous grants is limited.",
    ],
    notesForCentralAsia: [
      "For many applicants, Hong Kong or Korea may offer a better balance of scholarship chances and competitiveness.",
      "Some rumours exist about nationality‑specific issues (e.g. past transcript fraud), but such claims are unverified and should be treated with caution.",
    ],
    verificationNotes: [
      {
        text: "Claims like “50 full rides” for internationals and rumours about bias against certain nationalities are not confirmed officially.",
        status: "needs-check",
      },
    ],
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    region: "Middle East",
    summary:
      "Generous scholarship environment with US branch campuses and strong local universities, especially for CS and engineering.",
    overviewBlocks: [
      "The UAE is often attractive to Central Asia applicants because it combines a relatively accessible English environment with modern campuses and, in some cases, strong scholarship packages.",
      "You can find both local flagship universities (e.g., Khalifa University) and highly selective international campuses (e.g., NYU Abu Dhabi). Fit can vary widely: some places are research-heavy, others are more teaching/industry oriented.",
      "Because scholarship structures and admission requirements can differ by programme and year, treat any claim about “maximum scholarship” or exact thresholds as needs-check unless it comes directly from an official document.",
    ],
    recommendedMajors: ["CS", "Engineering", "Other"],
    languageEnvironment: [
      "Many universities offer English-medium undergraduate education.",
      "Daily life is multilingual with a large expat community; English-only students can function comfortably.",
    ],
    applicationCulture: [
      "Often holistic; some institutions may emphasise extracurriculars and fit alongside academics (needs-check).",
      "Always verify whether tests like SAT are required or optional for your programme.",
    ],
    typicalOpportunities: [
      "Strong facilities and project-based learning at several campuses.",
      "Internships can be good, but availability may depend on visa/work rules and major; verify locally.",
    ],
    keyPoints: [
      "Admissions are generally holistic; SAT may play a smaller role than in Hong Kong.",
      "NYU Abu Dhabi, AUS, Khalifa University, and MBZUAI can all offer substantial merit‑based aid for strong profiles.",
      "English‑speaking environment with modern campuses and infrastructure.",
    ],
    notesForCentralAsia: [
      "Attractive for students seeking generous aid in an English‑speaking setting closer to Central Asia.",
      "Compare packages against Hong Kong / Korea, especially if you have a strong STEM or CS profile.",
    ],
    verificationNotes: [
      {
        text: "Statements about exact SAT weighting at MBZUAI, AUS, and maximum scholarship levels at Khalifa are approximations.",
        status: "needs-check",
      },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    region: "Middle East",
    summary:
      "Home to Education City with US branch campuses and Qatar University, offering strong programmes in IR, CS, and media.",
    overviewBlocks: [
      "Qatar’s Education City model can be a great fit if you want a US-style curriculum and a small-cohort environment. It is often less about the “country system” and more about the specific branch campus culture.",
      "Competition can still be significant, especially for branch campuses with limited seats and scholarship budgets. Treat scholarship claims as verify-first unless you have official documentation.",
      "For Central Asia applicants, the practical upside is proximity and an English-friendly environment, but you should compare major fit carefully (e.g., CS at CMU Qatar vs IR at Georgetown Qatar).",
    ],
    recommendedMajors: ["CS", "Finance", "Other"],
    languageEnvironment: [
      "Branch campuses are typically English-medium.",
      "Local environment is Arabic + English in many contexts; English-only is workable day-to-day.",
    ],
    applicationCulture: [
      "Branch campuses often use holistic admissions with emphasis on fit and writing.",
      "Deadlines and document requirements differ by campus; verify individually.",
    ],
    typicalOpportunities: [
      "Small cohorts can mean closer access to advising and faculty.",
      "Internships exist, but options can be narrower than in larger ecosystems; verify career services outcomes.",
    ],
    keyPoints: [
      "Carnegie Mellon Qatar is notable for CS.",
      "Georgetown Qatar is strong for international relations and politics.",
      "Northwestern Qatar focuses on journalism, media, and communications.",
      "Full‑ride scholarships may exist, but competition is significant.",
    ],
    notesForCentralAsia: [
      "Education City offers US‑style degrees closer to home, with smaller cohorts.",
      "Campus culture varies between branch campuses; research each carefully.",
    ],
    verificationNotes: [
      {
        text: "Availability and criteria for full‑ride awards change by year and campus.",
        status: "needs-check",
      },
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    region: "Middle East",
    summary:
      "Selective technical universities with strong funding in STEM, but social life may feel more constrained for some internationals.",
    overviewBlocks: [
      "Saudi Arabia can be compelling for engineering/energy-oriented students because of the scale of local industry and the presence of strong technical universities.",
      "At the same time, personal fit matters: some applicants report cultural and social adjustments that can be significant. Treat social-life impressions as user-provided or needs-check unless you have direct experience.",
      "Admissions pathways can include special tracks (for example, SAT-track style windows for some programmes). Always confirm the exact definition of each track and the required documents on the official admissions page.",
    ],
    recommendedMajors: ["Engineering", "CS"],
    languageEnvironment: [
      "English is used in many technical contexts, but Arabic is dominant in daily life.",
      "Programme language varies by institution and track; verify per university.",
    ],
    applicationCulture: [
      "Can be mixed: some routes are metric-heavy, others can be holistic depending on programme.",
      "Scholarship structures can be generous but are institution-specific.",
    ],
    typicalOpportunities: [
      "Strong energy/engineering ecosystem; opportunities can align well for related majors.",
      "Research opportunities may be strong at technical universities, depending on lab capacity.",
    ],
    keyPoints: [
      "Institutions like KFUPM focus on engineering, energy, and applied sciences.",
      "Scholarships can be generous for strong STEM profiles.",
      "Some tracks may use SAT‑style exams as part of admissions.",
    ],
    notesForCentralAsia: [
      "Some international students report that social life feels limited; personal fit matters.",
      "Career outcomes can be strong in energy and engineering sectors.",
    ],
    verificationNotes: [
      {
        text: "Specific SAT‑based admission tracks and scholarship structures change over time.",
        status: "needs-check",
      },
    ],
  },
];

export const countriesBySlug = new Map(countries.map((c) => [c.slug, c]));


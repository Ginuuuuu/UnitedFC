import { ROUTES } from "@/constants";

export const COOKIE_CONSENT_STORAGE_KEY = "unitedfc_cookie_consent";
export const COOKIE_CONSENT_EVENT = "unitedfc:open-cookie-consent";

export const COOKIE_BANNER_DATA = {
  eyebrow: "COOKIE PREFERENCES",
  title: "Control Your Matchday Telemetry.",
  description:
    "UnitedFC uses essential cookies to keep club pages reliable and optional analytics to measure match-log and fixture engagement.",
  acceptLabel: "Accept",
  rejectLabel: "Reject",
  moreLabel: "More",
  lessLabel: "Less",
  saveLabel: "Save Selection",
  policyLabel: "Read Cookies Policy",
  categories: [
    {
      id: "essential",
      title: "Strictly Necessary",
      description: "Required for navigation stability, form validation, and storing your consent.",
      locked: true,
    },
    {
      id: "preferences",
      title: "Club Preferences",
      description: "Remembers squad unit filters, DIVUP governance tab views, and reading state.",
      locked: false,
    },
    {
      id: "analytics",
      title: "Match & Site Analytics",
      description: "Aggregated traffic telemetry helping club operations scale matchday coverage.",
      locked: false,
    },
  ],
};

export const COOKIES_PAGE_DATA = {
  hero: {
    word: "cookies",
    description:
      "How UnitedFC handles browser storage, session integrity, and supporter privacy across every club touchpoint.",
    bullets: [
      "Zero ad-network retargeting trackers",
      "Transparent essential vs optional controls",
      "Instant preference updates anytime",
    ],
  },
  intro: {
    eyebrow: "01 / TELEMETRY & STORAGE GOVERNANCE",
    title: "Built Clean. No Hidden Trackers.",
    description:
      "United Thamizhagam FC (operated by ENOMOTIA) operates on a strict privacy-minimal architecture. Browser cookies and local storage keys are limited solely to technical stability, supporter preference memory, and anonymized club analytics.",
    meta: [
      { label: "LAST UPDATED", value: "DEC 2026" },
      { label: "TRACKERS SOLD", value: "ZERO" },
      { label: "CONSENT RECORD", value: "LOCAL ONLY" },
      { label: "CONTROLLER", value: "ENOMOTIA" },
    ],
  },
  sections: [
    {
      number: "01",
      title: "Strictly Necessary Cookies",
      body: "These tokens keep core club features operational — including security request checks on contact & trial dispatches, route transitions, and saving your cookie consent decision under the `unitedfc_cookie_consent` key. Disabling browser storage globally may disrupt form submissions.",
    },
    {
      number: "02",
      title: "Functional Club Preferences",
      body: "Preference storage remembers non-identifying interface choices such as your selected positional filter in the First Team Directory or active framework pillar on the DIVUP governance page so you do not lose context when switching routes.",
    },
    {
      number: "03",
      title: "Aggregated Matchday Analytics",
      body: "When consented, lightweight telemetry measures page load health, match-log readership, and timeline engagement in aggregate. UnitedFC never builds individual advertising profiles or sells visitor data to third-party brokers.",
    },
    {
      number: "04",
      title: "Third-Party Links & Social Channels",
      body: "Links out to club social channels (X, Instagram, LinkedIn, Facebook) navigate directly to external platforms governed by their respective cookie policies. No hidden social tracking pixels load inside UnitedFC pages without interaction.",
    },
    {
      number: "05",
      title: "Retention Schedule",
      body: "Session tokens expire immediately when your browser closes. Consent choices persist locally for up to 12 months unless cleared via browser settings or updated manually through our Cookie Preferences controller below.",
    },
    {
      number: "06",
      title: "Browser & Device Controls",
      body: "Modern browsers allow blocking or clearing site storage at any time via privacy settings. Blocking strictly necessary storage only clears saved consent choices and preference filters without affecting access to match logs or fixtures.",
    },
  ],
  tableTitle: "Registered Storage & Cookie Ledger",
  tableHeaders: ["Storage Key", "Category", "Purpose", "Duration"],
  tableRows: [
    [
      "unitedfc_cookie_consent",
      "Strictly Necessary",
      "Stores your accepted/rejected cookie categories locally",
      "12 Months",
    ],
    [
      "unitedfc_unit_filter",
      "Club Preferences",
      "Maintains positional unit selection in the Squad directory",
      "Session",
    ],
    [
      "unitedfc_divup_tab",
      "Club Preferences",
      "Preserves active sporting & governance tab on DIVUP routes",
      "Session",
    ],
    [
      "_ufc_telemetry",
      "Match Analytics",
      "Aggregated anonymous page performance and fixture reads",
      "30 Days",
    ],
  ],
  relatedLinks: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY },
    { label: "Terms of Service", href: ROUTES.TERMS },
  ],
};

export const PRIVACY_PAGE_DATA = {
  hero: {
    word: "privacy",
    description:
      "Protecting player records, trial applicant details, volunteer information, and supporter communications across UnitedFC.",
    bullets: [
      "Trial & volunteer data used strictly for ops",
      "U-18 guardian verification safeguard",
      "Direct deletion & access desk",
    ],
  },
  intro: {
    eyebrow: "01 / DATA STEWARDSHIP CHARTER",
    title: "Your Information Belongs on the Pitch Scope — Nowhere Else.",
    description:
      "ENOMOTIA and United Thamizhagam FC collect only the information voluntarily submitted through open trial applications, matchday volunteer sign-ups, fixture invitations, and newsletter dispatches.",
    meta: [
      { label: "DATA CONTROLLER", value: "ENOMOTIA" },
      { label: "REPLY SLA", value: "14 DAYS" },
      { label: "DATA BROKERING", value: "NEVER" },
      { label: "CONTACT DESK", value: "HELLO@UNITEDFC.CLUB" },
    ],
  },
  sections: [
    {
      number: "01",
      title: "Information We Collect Directly",
      body: "When you submit the Club Desk dispatch form, apply for open squad trials, join matchday volunteers, or subscribe to club newsletters, we record only the name, email address, track selection, and message details you provide.",
    },
    {
      number: "02",
      title: "Player Profiles & DIVUP Match Records",
      body: "Registered first-team players appear in public matchday squads alongside playing position, squad number, and aggregate DIVUP match performance metrics verified under club sporting governance.",
    },
    {
      number: "03",
      title: "Matchday Photography, Reels & Media",
      body: "Open fixtures and training nights at Chennai Grassroots Complex may be photographed or filmed for match logs and club documentaries. Any attendee or player requesting removal of specific media may write to hello@unitedfc.club with the fixture date.",
    },
    {
      number: "04",
      title: "Youth & U-18 Trialist Safeguards",
      body: "Minors participating in club assessment trials must submit emergency guardian contact authorization prior to taking the pitch. Minor contact details are excluded from public marketing distributions.",
    },
    {
      number: "05",
      title: "Data Retention & Security Controls",
      body: "Trial and volunteer submissions are retained only across active ten-match cycles or operational seasons. Club databases enforce strict least-privilege access restricted to verified technical and operations leads.",
    },
    {
      number: "06",
      title: "Your Access, Correction & Erasure Rights",
      body: "You may request a copy of personal records held by UnitedFC, request corrections to squad or contact records, or ask for full deletion at any time by contacting hello@unitedfc.club.",
    },
    {
      number: "07",
      title: "Policy Updates & Incident Escalation",
      body: "Material changes to how ENOMOTIA handles club, player, or supporter data are published directly on this page with an updated revision stamp. Urgent privacy concerns receive priority escalation to club leadership.",
    },
  ],
  tableTitle: "Club Data Processing Matrix",
  tableHeaders: ["Data Scope", "Collected Details", "Operational Basis", "Retention"],
  tableRows: [
    [
      "Squad Trialists",
      "Name, email, preferred position, trial dates",
      "Sporting selection & scheduling",
      "1 Season",
    ],
    [
      "Matchday Volunteers",
      "Name, email, ops crew track, availability",
      "Matchday briefing & accreditation",
      "Active Season",
    ],
    [
      "First Team Profiles",
      "Player name, number, position & DIVUP telemetry",
      "Legitimate sporting record",
      "Active Career / Archive",
    ],
    [
      "Newsletter Subscribers",
      "Email address submitted in footer",
      "Explicit opt-in consent",
      "Until Unsubscribe",
    ],
  ],
  relatedLinks: [
    { label: "Cookies Policy", href: ROUTES.COOKIES },
    { label: "Terms of Service", href: ROUTES.TERMS },
  ],
};

export const TERMS_PAGE_DATA = {
  hero: {
    word: "terms",
    description:
      "Rules of engagement covering website usage, open squad trial eligibility, matchday ground conduct, and UnitedFC brand assets.",
    bullets: [
      "Merit-only open trial & DIVUP standards",
      "Chennai Grassroots Complex code of conduct",
      "Crest, photography & editorial IP rights",
    ],
  },
  intro: {
    eyebrow: "01 / CLUB GOVERNANCE & TERMS OF USE",
    title: "One Standard Across Pitch, Touchline, and Digital.",
    description:
      "By accessing the UnitedFC website, registering for open trials, scheduling exhibition fixtures, or attending club matchdays, you agree to the sporting, safety, and intellectual-property rules below.",
    meta: [
      { label: "ENTITY", value: "ENOMOTIA" },
      { label: "JURISDICTION", value: "CHENNAI, IN" },
      { label: "LEAGUE CODE", value: "DIVUP RULES" },
      { label: "INQUIRIES", value: "HELLO@UNITEDFC.CLUB" },
    ],
  },
  sections: [
    {
      number: "01",
      title: "Open Trials & Sporting Selection",
      body: "Submission of a trial application registers interest for upcoming ten-match evaluation windows only and does not guarantee first-team contract selection. All trialists confirm physical fitness to participate in full-contact 11-a-side football.",
    },
    {
      number: "02",
      title: "Ground Conduct & Zero-Discrimination Rule",
      body: "Supporters, visiting squads, volunteers, and players at Chennai Grassroots Complex must uphold strict respect toward match officials, opponents, and spectators. Verbal abuse, pitch encroachment, or discrimination results in immediate removal.",
    },
    {
      number: "03",
      title: "Friendly Fixtures & Weather Rescheduling",
      body: "Confirmed exhibition or DIVUP qualifying fixtures may be rescheduled for pitch safety, severe weather, or floodlight maintenance. Opposition captains receive minimum 24-hour notice whenever conditions shift.",
    },
    {
      number: "04",
      title: "Club Intellectual Property & Crest Usage",
      body: "All United Thamizhagam FC marks, UnitedFC typography, ENOMOTIA identifiers, Project 2047 heritage materials, and original photography remain proprietary club property. Non-commercial editorial sharing with attribution is welcomed; unauthorized merchandise or sponsorship impersonation is prohibited.",
    },
    {
      number: "05",
      title: "Information Accuracy & Liability Limits",
      body: "While match logs, squad KPIs, and DIVUP standings are reviewed by club analysts after every fixture, live schedules and roster statuses remain subject to tactical updates without prior notice.",
    },
    {
      number: "06",
      title: "Governing Law & Formal Notices",
      body: "These terms are governed by the applicable laws of India with venue in Chennai, Tamil Nadu. Formal club communications should be addressed to hello@unitedfc.club.",
    },
    {
      number: "07",
      title: "Volunteers, Media Releases & Participation",
      body: "Matchday volunteers operating along the touchline must follow technical-zone accreditation briefings issued by Club Operations. Volunteer service builds club heritage and sports-ops experience without implying salaried employment unless contracted separately.",
    },
  ],
  tableTitle: "Governance & Matchday Standards Summary",
  tableHeaders: ["Domain", "Applicable Rule", "Authority", "Review Cycle"],
  tableRows: [
    [
      "Open Trials",
      "Zero paid entry; 11-a-side merit fitness required",
      "Technical Staff",
      "Per 10 Matches",
    ],
    [
      "Ground Safety",
      "Shinguards, studs compliance & zero tolerance conduct",
      "Match Commissioner",
      "Every Fixture",
    ],
    [
      "Media & Crest",
      "No unauthorized merchandise or brand impersonation",
      "ENOMOTIA",
      "Continuous",
    ],
    [
      "DIVUP Standings",
      "Logged match metrics subject to official verification",
      "DIVUP Competition Desk",
      "Post-Match",
    ],
  ],
  relatedLinks: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY },
    { label: "Cookies Policy", href: ROUTES.COOKIES },
  ],
};

import { ROUTES } from "@/constants";

export const COOKIE_CONSENT_STORAGE_KEY = "unitedfc_cookie_consent";
export const COOKIE_CONSENT_EVENT = "unitedfc:open-cookie-consent";

export const COOKIE_BANNER_DATA = {
  eyebrow: "COOKIE PREFERENCES",
  title: "Control Your Matchday Telemetry.",
  description:
    "United Thamizhagam FC uses essential cookies to keep club pages reliable and optional analytics to measure match-log and fixture engagement.",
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
  lastUpdated: "DECEMBER 2026",
  sidebar: {
    cursiveEyebrow: "/ Cookies Charter",
    titleLines: ["Transparent", "club", "telemetry."],
    subtitle:
      "We run zero ad-network trackers. Browser storage exists strictly for navigation reliability, club filters, and optional matchday analytics.",
  },
  hero: {
    word: "cookies",
    description:
      "How United Thamizhagam FC handles browser storage, session integrity, and supporter privacy across every club touchpoint.",
    bullets: [
      "Zero ad-network retargeting trackers",
      "Transparent essential vs optional controls",
      "Instant preference updates anytime",
    ],
  },
  sections: [
    {
      number: "01",
      title: "WHO IS RESPONSIBLE",
      paragraphs: [
        "United Thamizhagam FC (operated by ENOMOTIA at Chennai Grassroots Complex, Tamil Nadu 600001) maintains the United Thamizhagam FC website strictly as a club and competition information platform.",
        "Questions about browser storage, cookie choices, or club digital governance can be directed to hello@unitedfc.club.",
      ],
    },
    {
      number: "02",
      title: "STRICTLY NECESSARY STORAGE",
      paragraphs: [
        "Essential browser storage runs automatically to keep core website navigation, routing state, and Club Desk form submissions reliable across desktop and mobile sessions.",
        "Your explicit cookie consent selection is stored locally inside your browser under the key unitedfc_cookie_consent so the bottom-right notice remembers your choice without repeatedly interrupting your reading.",
      ],
    },
    {
      number: "03",
      title: "FUNCTIONAL CLUB PREFERENCES",
      paragraphs: [
        "When preference storage is permitted, the website remembers non-identifying interface selections such as positional unit filters in the First Team Directory and active competition pillars across the DIVUP pages.",
        "These local entries contain zero names, emails, or personal identifiers and never track activity outside United Thamizhagam FC pages.",
      ],
    },
    {
      number: "04",
      title: "MATCHDAY ANALYTICS TELEMETRY",
      paragraphs: [
        "If you accept optional analytics, aggregated traffic measurements record overall page load health, match-log readership trends, and navigation flow across fixtures and news dispatches.",
        "United Thamizhagam FC never builds behavioral advertising profiles, never deploys third-party ad-network pixels, and never sells visitor metrics to data brokers.",
      ],
    },
    {
      number: "05",
      title: "EXTERNAL SOCIAL CHANNELS",
      paragraphs: [
        "Links leading to United Thamizhagam FC social channels including X, LinkedIn, Instagram, and Facebook navigate directly to external services operated by independent providers.",
        "Those external platforms set their own cookies only once you leave the United Thamizhagam FC domain and are governed entirely by their own privacy and cookie policies.",
      ],
    },
    {
      number: "06",
      title: "STORAGE LIFESPAN & RETENTION",
      paragraphs: [
        "Session-level preference states clear automatically when your browser window closes, while your stored cookie consent decision remains saved locally for up to twelve months unless reset sooner.",
        "Aggregated operational page telemetry is periodically rotated and never persists personal IP logs alongside browser preferences.",
      ],
    },
    {
      number: "07",
      title: "MANAGING YOUR PREFERENCES",
      paragraphs: [
        "You can accept, reject optional storage, or customize individual categories anytime using the Cookie Preferences control panel on this website.",
        "You may also clear or block browser storage completely inside your browser security settings at any point without losing access to public club dispatches or fixtures.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY },
    { label: "Terms of Service", href: ROUTES.TERMS },
  ],
};

export const PRIVACY_PAGE_DATA = {
  lastUpdated: "DECEMBER 2026",
  sidebar: {
    cursiveEyebrow: "/ Privacy Charter",
    titleLines: ["Protecting", "player & club", "records."],
    subtitle:
      "We safeguard trialist details, matchday volunteers, and first-team telemetry — collecting strictly what keeps football operations moving.",
  },
  hero: {
    word: "privacy",
    description:
      "Protecting player records, trial applicant details, volunteer information, and supporter communications across United Thamizhagam FC.",
    bullets: [
      "Trial & volunteer data used strictly for ops",
      "U-18 guardian verification safeguard",
      "Direct deletion & access desk",
    ],
  },
  sections: [
    {
      number: "01",
      title: "WHO IS RESPONSIBLE",
      paragraphs: [
        "ENOMOTIA and United Thamizhagam FC operate this website and oversee all personal records submitted through club applications, volunteer rosters, fixture inquiries, and matchday updates.",
        "You can reach the club data desk at any time regarding your records via hello@unitedfc.club.",
      ],
    },
    {
      number: "02",
      title: "WHAT THIS WEBSITE RECORDS",
      paragraphs: [
        "Browsing public United Thamizhagam FC pages requires no account creation. When consented, only aggregated traffic patterns, viewport compatibility metrics, and basic navigation performance are evaluated to keep matchday pages fast.",
        "United Thamizhagam FC does not collect financial card numbers on this site, does not sell supporter records, and does not share mailing lists with third-party advertisers.",
      ],
    },
    {
      number: "03",
      title: "OPEN TRIAL APPLICATIONS",
      paragraphs: [
        "When you submit a trial inquiry through the Contact Us desk, United Thamizhagam FC collects your full name, email address, preferred playing role, and brief sporting background.",
        "These details are reviewed exclusively by technical scouting leads to schedule upcoming ten-match cycle assessment slots and communicate ground timings in Chennai.",
      ],
    },
    {
      number: "04",
      title: "MATCHDAY VOLUNTEER CREWS",
      paragraphs: [
        "Volunteers registering for Touchline Operations, Media & Reels, Stats Logging, or Fan Zone Hosting share contact details used strictly for fixture briefings, pitchside accreditation, and matchday scheduling.",
        "Volunteer records are never repurposed for commercial outreach outside official United Thamizhagam FC match operations.",
      ],
    },
    {
      number: "05",
      title: "PLAYER PROFILES & DIVUP RECORDS",
      paragraphs: [
        "Active first-team players registered under United Thamizhagam FC sporting governance appear publicly with their club name, squad number, tactical role, and verified DIVUP competition indicators.",
        "Private residential addresses, personal contact numbers, and medical clearance documents remain offline inside restricted club administration records and are never displayed publicly.",
      ],
    },
    {
      number: "06",
      title: "MATCHDAY PHOTOGRAPHY & REELS",
      paragraphs: [
        "Public fixtures, open trial scrimmages, and club training sessions at Chennai Grassroots Complex may be photographed or filmed for editorial match logs and documentary archives.",
        "Any player, attendee, or visiting opponent requesting removal of a specific photograph or video clip may contact hello@unitedfc.club with the fixture date for prompt action.",
      ],
    },
    {
      number: "07",
      title: "YOUTH SAFEGUARDS & RETENTION",
      paragraphs: [
        "Applicants under eighteen years of age participating in United Thamizhagam FC trials must provide verified parental or guardian emergency contact clearance prior to stepping onto the pitch.",
        "Trial submissions, friendly fixture requests, and volunteer notes are retained strictly for the active ten-match cycle or competitive season and purged once operational use concludes.",
      ],
    },
    {
      number: "08",
      title: "YOUR RIGHTS & DELETION DESK",
      paragraphs: [
        "You hold full rights to request a summary of any personal information held by United Thamizhagam FC, request factual corrections to squad or inquiry records, or request permanent erasure of your submissions.",
        "Send any access, update, or deletion request directly to hello@unitedfc.club for human review within fourteen business days.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Cookies Policy", href: ROUTES.COOKIES },
    { label: "Terms of Service", href: ROUTES.TERMS },
  ],
};

export const TERMS_PAGE_DATA = {
  lastUpdated: "DECEMBER 2026",
  sidebar: {
    cursiveEyebrow: "/ Club Governance",
    titleLines: ["One rulebook", "from pitch to", "digital."],
    subtitle:
      "Clear expectations governing open merit trials, Chennai Grassroots Complex ground conduct, volunteer crews, and official United Thamizhagam FC assets.",
  },
  hero: {
    word: "terms",
    description:
      "Rules of engagement covering website usage, open squad trial eligibility, matchday ground conduct, and United Thamizhagam FC brand assets.",
    bullets: [
      "Merit-only open trial & DIVUP standards",
      "Chennai Grassroots Complex code of conduct",
      "Crest, photography & editorial IP rights",
    ],
  },
  sections: [
    {
      number: "01",
      title: "ACCEPTANCE OF CLUB TERMS",
      paragraphs: [
        "By accessing the United Thamizhagam FC website, submitting trial or volunteer forms, arranging exhibition matches, or attending home fixtures hosted by United Thamizhagam FC (ENOMOTIA), you agree to comply with these Terms of Service.",
        "If you disagree with any part of these standards, please refrain from submitting operational registrations or utilizing proprietary club materials.",
      ],
    },
    {
      number: "02",
      title: "OPEN TRIAL ELIGIBILITY & SELECTION",
      paragraphs: [
        "Submitting an open trial registration enters your profile for assessment scheduling across upcoming ten-match DIVUP cycles and never guarantees selection into the final 22-player first-team roster.",
        "United Thamizhagam FC operates strictly on merit-only sporting criteria with zero paid trial entry fees or roster buy-ins.",
      ],
    },
    {
      number: "03",
      title: "PHYSICAL FITNESS & GEAR STANDARDS",
      paragraphs: [
        "All trialists, registered squad players, and visiting opposition athletes confirm they are medically fit for full-contact 11-a-side football before entering the pitch.",
        "Proper molded cleats suited to turf conditions and regulation shin guards are mandatory for every training block, assessment match, and official fixture.",
      ],
    },
    {
      number: "04",
      title: "GROUND CONDUCT & ZERO TOLERANCE",
      paragraphs: [
        "Supporters, visiting teams, volunteers, and players at Chennai Grassroots Complex must maintain unconditional respect toward match referees, touchline staff, and opponents.",
        "Verbal abuse, discriminatory language, violent conduct, or unauthorized pitch encroachment results in immediate removal from club grounds and permanent matchday bans.",
      ],
    },
    {
      number: "05",
      title: "FIXTURES & WEATHER RESCHEDULING",
      paragraphs: [
        "Published match kickoff times, DIVUP standings previews, and open trial dates remain subject to adjustment due to monsoon weather, turf drainage safety, or competition board rulings.",
        "Visiting captains and shortlisted trialists receive direct club desk notice whenever ground conditions require rescheduling.",
      ],
    },
    {
      number: "06",
      title: "VOLUNTEER BRIEFINGS & OPERATIONS",
      paragraphs: [
        "Matchday volunteers agree to follow technical-zone safety boundaries, media guidelines, and pre-match crew briefings issued 48 hours prior to kickoff.",
        "Volunteering provides genuine sports-operations involvement and club community access without establishing salaried employment unless governed by a separate signed agreement.",
      ],
    },
    {
      number: "07",
      title: "INTELLECTUAL PROPERTY & CREST",
      paragraphs: [
        "All United Thamizhagam FC emblems, wordmarks, Project 2047 heritage materials, photography, and editorial copy, alongside the ENOMOTIA wordmark, belong exclusively to their respective owners.",
        "Non-commercial supporter sharing with proper attribution is welcomed, whereas unauthorized merchandise printing, counterfeit ticketing, or false partnership claims are strictly prohibited.",
      ],
    },
    {
      number: "08",
      title: "GOVERNING LAW & FORMAL NOTICES",
      paragraphs: [
        "United Thamizhagam FC publishes match logs and squad statistics in good faith following post-match verification, without warranty regarding real-time third-party delays.",
        "These terms are governed by the laws of India with jurisdiction in Chennai, Tamil Nadu, and formal notices may be sent to hello@unitedfc.club.",
      ],
    },
  ],
  relatedLinks: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY },
    { label: "Cookies Policy", href: ROUTES.COOKIES },
  ],
};

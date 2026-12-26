export const NAV_GROUPS = [
  {
    label: "Topics",
    items: [
      { href: "/protocols/sleep-hygiene-protocol", label: "Sleep", desc: "Six steps ranked by evidence" },
      { href: "/cardio", label: "Zone 2 & VO₂ Max", desc: "Heart-rate calculator and guides" },
      { href: "/protocols/longevity-nutrition-framework", label: "Nutrition", desc: "Which food changes matter most" },
      { href: "/protocols/breathwork-protocols", label: "Stress & Breathwork", desc: "Techniques tested in trials" },
      { href: "/protocols/longevity-exercise-protocol", label: "Exercise", desc: "How much strength and cardio" },
    ],
  },
  {
    label: "Reviews",
    items: [
      { href: "/category/supplements", label: "Supplements", desc: "NMN, creatine, magnesium & more" },
      { href: "/category/wearables", label: "Wearables", desc: "WHOOP, Oura, Garmin, CGMs" },
      { href: "/category/recovery", label: "Recovery Devices", desc: "Sauna, cold plunge, red light" },
      { href: "/category/diagnostics", label: "Diagnostics", desc: "Blood tests, VO₂ max, biomarkers" },
      { href: "/best", label: "Best Of", desc: "Top-ranked picks by category" },
    ],
  },
  {
    label: "Learn",
    items: [
      { href: "/protocols", label: "Expert Protocols", desc: "Huberman, Sinclair, Bryan Johnson & more" },
      { href: "/compare", label: "Comparisons", desc: "Head-to-head product breakdowns" },
      { href: "/database", label: "Supplement Database", desc: "68 products, graded where reviewed" },
      { href: "/supplements/itp-mouse-lifespan-results", label: "ITP Results", desc: "What extended mouse lifespan" },
      { href: "/supplements/longevity-clinical-trials", label: "Human Trials", desc: "29 studies with end dates" },
      { href: "/cost-per-dose", label: "Cost per Study Dose", desc: "Monthly price at the dose studies used" },
      { href: "/glossary", label: "Glossary", desc: "Longevity terms explained" },
      { href: "/authors", label: "Editorial Team", desc: "How articles are attributed and reviewed" },
      { href: "/get-started", label: "Beginner Path", desc: "5-step plan for new optimisers" },
    ],
  },
];

export const FOOTER_LINKS: Record<string, [string, string][]> = {
  Topics: [
    ["Sleep", "/protocols/sleep-hygiene-protocol"],
    ["Zone 2 & VO₂ Max", "/cardio"],
    ["Nutrition", "/protocols/longevity-nutrition-framework"],
    ["Stress & Breathwork", "/protocols/breathwork-protocols"],
    ["Exercise", "/protocols/longevity-exercise-protocol"],
  ],
  Reviews: [
    ["Supplements", "/category/supplements"],
    ["Wearables", "/category/wearables"],
    ["Recovery", "/category/recovery"],
    ["Diagnostics", "/category/diagnostics"],
    ["Best Picks", "/best"],
  ],
  Tools: [
    ["Build My Plan", "/get-started"],
    ["Research Database", "/database"],
    ["Cost per Study Dose", "/cost-per-dose"],
    ["Cost-per-Dose Statistics", "/cost-per-dose-statistics"],
    ["Free Widgets and Data", "/free-tools"],
    ["Data API", "/api"],
    ["Press Kit", "/press"],
    ["Expert Protocols", "/protocols"],
    ["Habit Reflection", "/quiz"],
    ["Comparisons", "/compare"],
    ["Glossary", "/glossary"],
  ],
  Company: [
    ["About", "/about"],
    ["Editorial Team", "/authors"],
    ["How we research", "/how-we-research"],
    ["Editorial policy", "/editorial-policy"],
    ["Corrections log", "/corrections"],
    ["Contact", "/contact"],
    ["Affiliate Disclosure", "/about#affiliate"],
    ["Privacy Policy", "/privacy"],
    ["Terms of Service", "/terms"],
  ],
};

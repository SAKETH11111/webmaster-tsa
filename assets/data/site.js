export const SITE_META = {
  name: "Community Resource Hub",
  shortName: "Resource Hub",
  tagline: "Find community resources across the Cedar Valley.",
  description:
    "A warm, accessible directory prototype for finding food, housing, health, crisis, and family support resources across the Cedar Valley.",
  serviceAreaLabel: "Cedar Valley, including Cedar Falls, Waterloo, and Black Hawk County",
  serviceAreaShort: "Cedar Valley",
  languageSupportNote:
    "Language and accessibility details will be expanded as the reviewed dataset grows.",
  trustLine: "Student-built, source-cited, and designed for static hosting.",
};

export const NAV_ITEMS = [
  { key: "home", label: "Home", href: "index.html" },
  { key: "directory", label: "Directory", href: "directory.html" },
  { key: "submit", label: "Submit a Resource", href: "submit.html" },
  { key: "about", label: "About", href: "about.html" },
  { key: "references", label: "References", href: "references.html" },
];

export const FOOTER_LINK_GROUPS = [
  {
    title: "Explore",
    links: NAV_ITEMS,
  },
  {
    title: "Trust And Access",
    links: [
      { label: "Crisis Help", href: "#crisis-support" },
      { label: "Accessibility", href: "about.html#accessibility-commitment" },
      { label: "Service Area", href: "about.html#service-area" },
      { label: "Sources", href: "references.html#research-sources" },
      { label: "Submission Review Process", href: "about.html#review-methodology" },
    ],
  },
];

export const CITY_OPTIONS = [
  "Cedar Falls",
  "Waterloo",
  "Waverly",
  "Evansdale",
  "Black Hawk County",
  "Cedar Valley",
];

export const COST_OPTIONS = ["Free", "Low-cost", "Varies"];

export const SERVICE_AREA_OPTIONS = [
  "Cedar Falls",
  "Waterloo",
  "Black Hawk County",
  "Cedar Valley",
];

export const ACCESSIBILITY_OPTIONS = [
  "Wheelchair accessible entrance",
  "Interpretation available",
  "Transit nearby",
  "Quiet waiting space",
];

export const CRISIS_CONTACTS = [
  {
    label: "Call or text 988",
    detail: "Suicide and Crisis Lifeline for immediate mental health support.",
    href: "tel:988",
  },
  {
    label: "Dial 211",
    detail: "Help finding local food, shelter, utility, and community services.",
    href: "tel:211",
  },
  {
    label: "Call 911",
    detail: "Emergency response for immediate danger or medical emergencies.",
    href: "tel:911",
  },
];

export const STARTER_DATA_NOTE =
  "This scaffold includes a starter dataset and section shells so later phases can expand real reviewed content without restructuring the site.";

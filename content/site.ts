import type { CrisisContact, NavItem } from "@/lib/types";

export const SITE_META = {
  name: "Cedar Compass",
  tagline: "Find community resources across the Cedar Valley.",
  description:
    "Cedar Compass helps Cedar Falls, Waterloo, and Cedar Valley residents find local support for food, housing, health, employment, and more.",
  serviceArea:
    "Cedar Valley, including Cedar Falls, Waterloo, and Black Hawk County",
  serviceAreaShort: "Cedar Valley",
  trustLine: "Student-built. Source-cited. Designed for real people.",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Directory", href: "/directory" },
  { label: "Guides", href: "/guides" },
  { label: "Submit", href: "/submit" },
  { label: "About", href: "/about" },
  { label: "References", href: "/references" },
];

export const CRISIS_CONTACTS: CrisisContact[] = [
  {
    label: "988",
    detail: "Suicide & Crisis Lifeline: call, text, or chat 24/7.",
    href: "tel:988",
    action: "Call 988",
  },
  {
    label: "211",
    detail:
      "Community services and referrals: food, housing, utilities, and more.",
    href: "tel:211",
    action: "Call 211",
  },
  {
    label: "911",
    detail: "Emergency response for immediate danger or medical emergencies.",
    href: "tel:911",
    action: "Call 911",
  },
];

export const FOOTER_SECTIONS = [
  {
    title: "Navigate",
    links: [
      { label: "Directory", href: "/directory" },
      { label: "Guides", href: "/guides" },
      { label: "Submit a Resource", href: "/submit" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Trust & Access",
    links: [
      { label: "Crisis Help", href: "#crisis" },
      { label: "Accessibility", href: "/about#accessibility" },
      { label: "Our Methodology", href: "/about#methodology" },
      { label: "References", href: "/references" },
    ],
  },
];

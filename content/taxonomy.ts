import type { Category } from "@/lib/types";

export const CATEGORIES: Category[] = [
  {
    slug: "food-assistance",
    label: "Food Assistance",
    description: "Pantries, meals, grocery support, and nutrition programs.",
    icon: "UtensilsCrossed",
    accent: "harvest",
    showOnHome: true,
  },
  {
    slug: "housing-and-shelter",
    label: "Housing & Shelter",
    description: "Emergency shelter, rent help, and housing guidance.",
    icon: "Home",
    accent: "river",
    showOnHome: true,
  },
  {
    slug: "mental-health-and-crisis",
    label: "Mental Health & Crisis",
    description: "Counseling, crisis lines, and emotional wellness support.",
    icon: "HeartHandshake",
    accent: "clay",
    showOnHome: true,
  },
  {
    slug: "health-and-medical",
    label: "Health & Medical",
    description: "Clinics, low-cost care, and preventative health services.",
    icon: "Stethoscope",
    accent: "evergreen",
    showOnHome: true,
  },
  {
    slug: "employment-and-financial-help",
    label: "Employment & Financial Help",
    description: "Job training, resume help, utility assistance, and benefits.",
    icon: "Briefcase",
    accent: "river",
    showOnHome: true,
  },
  {
    slug: "family-and-child-support",
    label: "Family & Child Support",
    description: "Childcare, parenting support, and youth programs.",
    icon: "Users",
    accent: "clay",
    showOnHome: true,
  },
  {
    slug: "education-and-community",
    label: "Education & Community",
    description: "Libraries, tutoring, legal aid, and community programs.",
    icon: "GraduationCap",
    accent: "evergreen",
    showOnHome: true,
  },
  {
    slug: "transportation",
    label: "Transportation",
    description: "Public transit, ride assistance, and mobility support.",
    icon: "Bus",
    accent: "river",
    showOnHome: true,
  },
  {
    slug: "seniors-and-disability",
    label: "Seniors & Disability",
    description: "Aging services, independent living, and accessibility support.",
    icon: "Accessibility",
    accent: "harvest",
    showOnHome: false,
  },
  {
    slug: "domestic-violence-and-safety",
    label: "Domestic Violence & Safety",
    description: "Shelter, advocacy, and survivor support services.",
    icon: "ShieldCheck",
    accent: "clay",
    showOnHome: false,
  },
];

export const CATEGORY_LABELS = CATEGORIES.map((c) => c.label);

export function getCategoryByLabel(label: string): Category | undefined {
  return CATEGORIES.find((c) => c.label === label);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export const CITY_OPTIONS = [
  "Cedar Falls",
  "Waterloo",
  "Waverly",
  "Evansdale",
  "Hudson",
];

export const SERVICE_AREA_OPTIONS = [
  "Cedar Falls",
  "Waterloo",
  "Black Hawk County",
  "Cedar Valley",
];

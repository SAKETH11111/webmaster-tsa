export interface Resource {
  id: string;
  name: string;
  primaryCategory: string;
  secondaryCategories?: string[];
  city: string;
  serviceArea: string[];
  summary: string;
  services: string[];
  contactPhone: string;
  website: string;
  address: string;
  hours?: string;
  email?: string;
  languages?: string[];
  eligibility?: string;
  cost?: string;
  appointmentRequired?: boolean;
  wheelchairAccessible?: boolean;
  youthFriendly?: boolean;
  familyFocused?: boolean;
  seniorFocused?: boolean;
  crisis?: boolean;
  featured?: boolean;
  latitude?: number;
  longitude?: number;
  lastVerified?: string;
  logoUrl?: string;
}

export interface Category {
  slug: string;
  label: string;
  description: string;
  icon: string;
  accent: "river" | "harvest" | "clay" | "evergreen";
  showOnHome: boolean;
}

export interface Spotlight {
  resourceId: string;
  headline: string;
  summary: string;
  reason: string;
  ctaLabel: string;
  themeTag: string;
  priority: number;
}

export interface Guide {
  id: string;
  title: string;
  summary: string;
  icon: string;
  content: string;
}

export interface CrisisContact {
  label: string;
  detail: string;
  href: string;
  action: string;
}

export interface NavItem {
  label: string;
  href: string;
}

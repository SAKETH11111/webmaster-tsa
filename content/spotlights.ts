import type { Spotlight } from "@/lib/types";

export const SPOTLIGHTS: Spotlight[] = [
  {
    resourceId: "211-iowa",
    headline: "Not sure where to start? Dial 211.",
    summary:
      "211 Iowa connects you to thousands of local services across the state: food, housing, utilities, health care, and more. Available 24/7 by phone, text, or chat, it's often the best first step when you're not sure which resource fits your situation.",
    reason:
      "211 reduces the overwhelm of searching for help by routing people directly to the right local service.",
    ctaLabel: "Learn about 211",
    themeTag: "Community Assistance",
    priority: 1,
  },
  {
    resourceId: "northeast-iowa-food-bank",
    headline: "No one in Cedar Valley should go hungry.",
    summary:
      "The Northeast Iowa Food Bank serves 16 counties, distributing millions of meals each year through partner pantries, mobile distributions, and school programs. If you or your family needs food support, help is available with no appointment needed.",
    reason:
      "Food access is one of the most urgent and time-sensitive needs in the Cedar Valley.",
    ctaLabel: "Find food help",
    themeTag: "Food Access",
    priority: 2,
  },
  {
    resourceId: "peoples-community-health-clinic",
    headline: "Affordable health care, no matter your situation.",
    summary:
      "Peoples Community Health Clinic in Waterloo provides primary care, dental, behavioral health, and pharmacy services on a sliding-fee scale. They serve everyone, whether insured or not, in English, Spanish, Bosnian, and French.",
    reason:
      "Access to primary care shouldn't depend on insurance status. PCHC fills a critical gap.",
    ctaLabel: "Get care info",
    themeTag: "Health & Wellness",
    priority: 3,
  },
];

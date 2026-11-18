/* ============================================================
   Request form option IDs.
   Labels are resolved from translations under `request.options.*`.
   ============================================================ */

export const countryOptions = ["egypt", "saudi-arabia", "other"] as const;
export type CountryOption = (typeof countryOptions)[number];

export const projectTypeOptions = [
  "web-development",
  "telegram-development",
  "automation-software",
  "maintenance-support",
  "other",
] as const;
export type ProjectTypeOption = (typeof projectTypeOptions)[number];

export const budgetOptions = [
  "under-500",
  "500-1000",
  "1000-3000",
  "3000-5000",
  "5000-plus",
  "discuss",
] as const;
export type BudgetOption = (typeof budgetOptions)[number];

export const deadlineOptions = [
  "asap",
  "1-month",
  "2-3-months",
  "flexible",
] as const;
export type DeadlineOption = (typeof deadlineOptions)[number];

export const preferredLanguageOptions = ["ar", "en"] as const;
export type PreferredLanguageOption = (typeof preferredLanguageOptions)[number];
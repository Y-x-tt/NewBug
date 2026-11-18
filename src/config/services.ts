/* ============================================================
   Services configuration.
   Only defines structure (IDs, icons, accents, sub-item IDs).
   All human-readable text lives in src/translations/*.
   ============================================================ */

export type ServiceId =
  | "web-development"
  | "telegram-development"
  | "automation-software"
  | "maintenance-support";

export type ServiceIcon = "web" | "telegram" | "automation" | "support";

export type ServiceAccent = "purple" | "blue" | "cyan" | "gradient";

export interface ServiceConfig {
  id: ServiceId;
  icon: ServiceIcon;
  accent: ServiceAccent;
  /** Sub-item IDs — resolved to labels via `services.items.<id>.subItems.<subId>` */
  subItems: string[];
}

export const services: ServiceConfig[] = [
  {
    id: "web-development",
    icon: "web",
    accent: "purple",
    subItems: [
      "personal-websites",
      "business-websites",
      "company-websites",
      "restaurant-websites",
      "clinic-websites",
      "portfolio-websites",
      "landing-pages",
      "ecommerce-websites",
      "booking-websites",
      "custom-web-apps",
    ],
  },
  {
    id: "telegram-development",
    icon: "telegram",
    accent: "blue",
    subItems: [
      "telegram-bots",
      "management-bots",
      "support-bots",
      "ordering-bots",
      "booking-bots",
      "automation-bots",
      "custom-telegram-systems",
      "telegram-mini-apps",
    ],
  },
  {
    id: "automation-software",
    icon: "automation",
    accent: "cyan",
    subItems: [
      "workflow-automation",
      "custom-software",
      "api-integrations",
      "data-management",
      "admin-dashboards",
      "business-process-automation",
    ],
  },
  {
    id: "maintenance-support",
    icon: "support",
    accent: "gradient",
    subItems: [
      "website-maintenance",
      "bug-fixing",
      "performance-optimization",
      "security-improvements",
      "feature-development",
      "technical-support",
    ],
  },
];

export const serviceIds: ServiceId[] = services.map((s) => s.id);

export function isValidServiceId(id: string | undefined): id is ServiceId {
  return !!id && (serviceIds as string[]).includes(id);
}

export function getService(id: string | undefined): ServiceConfig | undefined {
  if (!id) return undefined;
  return services.find((s) => s.id === id);
}
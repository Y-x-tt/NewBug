import { siteConfig } from "@/config/site";
import { buildMailtoUrl, buildWhatsAppUrl } from "@/utils/whatsapp";
import { sanitizeMessageInput } from "@/utils/validation";
import type { Language } from "@/translations";

export interface RequestData {
  clientName: string;
  email: string;
  whatsapp: string;
  country: string;
  preferredLanguage: "ar" | "en";
  projectType: string;
  projectDescription: string;
  requiredFeatures: string;
  estimatedBudget: string;
  expectedDeadline: string;
  additionalNotes: string;
}

export interface BuiltRequest {
  message: string;
  whatsappUrl: string;
  mailtoUrl: string;
  subject: string;
}

type Translator = (key: string) => string;

const LABELS = {
  en: {
    header: "New Project Request — NewBug",
    client: "Client",
    email: "Email",
    whatsapp: "WhatsApp",
    country: "Country",
    language: "Preferred Language",
    projectType: "Project Type",
    description: "Project Description",
    features: "Required Features",
    budget: "Estimated Budget",
    deadline: "Expected Deadline",
    notes: "Additional Notes",
    footer: "— Sent from newbug.dev",
    subjectPrefix: "New Project Request —",
  },
  ar: {
    header: "طلب مشروع جديد — نيوباج",
    client: "العميل",
    email: "البريد الإلكتروني",
    whatsapp: "واتساب",
    country: "الدولة",
    language: "اللغة المفضلة",
    projectType: "نوع المشروع",
    description: "وصف المشروع",
    features: "الميزات المطلوبة",
    budget: "الميزانية التقديرية",
    deadline: "الموعد المتوقع",
    notes: "ملاحظات إضافية",
    footer: "— أُرسلت من newbug.dev",
    subjectPrefix: "طلب مشروع جديد —",
  },
} as const;

/**
 * Builds a professional, structured request message.
 * Empty optional fields are omitted from the message.
 */
export function buildRequestMessage(
  data: RequestData,
  t: Translator,
  lang: Language
): string {
  const L = LABELS[lang];
  const safe = (s: string) => sanitizeMessageInput(s);
  const has = (s: string) => safe(s).length > 0;

  const lines: string[] = [];
  lines.push(`*${L.header}*`);
  lines.push("");

  lines.push(`*${L.client}:* ${safe(data.clientName)}`);
  lines.push(`*${L.email}:* ${safe(data.email)}`);
  lines.push(`*${L.whatsapp}:* ${safe(data.whatsapp)}`);
  lines.push(
    `*${L.country}:* ${t(`request.options.countries.${data.country}`)}`
  );
  lines.push(
    `*${L.language}:* ${t(`request.options.languages.${data.preferredLanguage}`)}`
  );
  lines.push("");

  lines.push(
    `*${L.projectType}:* ${t(`request.options.projectTypes.${data.projectType}`)}`
  );
  lines.push("");
  lines.push(`*${L.description}:*`);
  lines.push(safe(data.projectDescription));
  lines.push("");

  if (has(data.requiredFeatures)) {
    lines.push(`*${L.features}:*`);
    lines.push(safe(data.requiredFeatures));
    lines.push("");
  }

  if (has(data.estimatedBudget)) {
    lines.push(
      `*${L.budget}:* ${t(`request.options.budgets.${data.estimatedBudget}`)}`
    );
  }

  if (has(data.expectedDeadline)) {
    lines.push(
      `*${L.deadline}:* ${t(`request.options.deadlines.${data.expectedDeadline}`)}`
    );
  }

  if (has(data.additionalNotes)) {
    lines.push("");
    lines.push(`*${L.notes}:*`);
    lines.push(safe(data.additionalNotes));
  }

  lines.push("");
  lines.push(L.footer);

  return lines.join("\n");
}

/**
 * Builds all outbound URL variants from a single request payload.
 * No network calls — purely client-side string/URL construction.
 */
export function buildRequest(
  data: RequestData,
  t: Translator,
  lang: Language
): BuiltRequest {
  const message = buildRequestMessage(data, t, lang);
  const subject = `${LABELS[lang].subjectPrefix} ${sanitizeMessageInput(
    data.clientName
  )} — ${t(`request.options.projectTypes.${data.projectType}`)}`;

  return {
    message,
    whatsappUrl: buildWhatsAppUrl(message),
    mailtoUrl: buildMailtoUrl(subject, message, siteConfig.email),
    subject,
  };
}
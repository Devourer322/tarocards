import type { LegalDocument } from "@/i18n/legal/types";

export const disclaimerEn: LegalDocument = {
  metaTitle: "Disclaimer",
  metaDescription: "Entertainment-only disclaimer for Arkana readings.",
  title: "Disclaimer",
  intro: "Arkana is provided for entertainment and general personal interest only.",
  sections: [
    {
      heading: "Not professional advice",
      paragraphs: [
        "Tarot, runes, numerology, astrology, and AI interpretations do not constitute medical, psychological, legal, tax, or investment advice. For those matters, consult qualified professionals.",
      ],
    },
    {
      heading: "Decisions",
      paragraphs: [
        "You are solely responsible for decisions you make. Do not rely on readings as the sole basis for health, safety, or financial choices.",
      ],
    },
    {
      heading: "Availability",
      paragraphs: [
        "We do not guarantee uninterrupted service or specific outcomes from any reading.",
      ],
    },
  ],
  backHome: "Back to home",
};

export const disclaimerRu: LegalDocument = {
  metaTitle: "Отказ от ответственности",
  metaDescription: "Развлекательный характер раскладов Аркана.",
  title: "Отказ от ответственности",
  intro: "Аркана предназначена только для развлечения и общего личного интереса.",
  sections: [
    {
      heading: "Не профессиональная консультация",
      paragraphs: [
        "Таро, руны, нумерология, астрология и AI-толкования не являются медицинской, психологической, юридической, налоговой или инвестиционной консультацией. По таким вопросам обращайтесь к специалистам.",
      ],
    },
    {
      heading: "Решения",
      paragraphs: [
        "За ваши решения отвечаете только вы. Не опирайтесь на расклады как на единственный источник в вопросах здоровья, безопасности или финансов.",
      ],
    },
    {
      heading: "Доступность",
      paragraphs: ["Мы не гарантируем бесперебойную работу или конкретный результат любого расклада."],
    },
  ],
  backHome: "На главную",
};
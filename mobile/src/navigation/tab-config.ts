import type { PracticeCategory } from '../practices/implemented-readings';

export type CategoryTabMeta = {
  id: PracticeCategory;
  title: string;
  symbol: string;
  description: string;
};

export const CATEGORY_TABS: CategoryTabMeta[] = [
  {
    id: 'tarot',
    title: 'Таро',
    symbol: '☽',
    description:
      'Расклады на классической колоде. Карты откроют скрытые знаки и направят к ответу.',
  },
  {
    id: 'numerology',
    title: 'Нумерология',
    symbol: '∞',
    description:
      'Число судьбы, души и личности — узнай, что шепчут цифры имени и даты рождения.',
  },
  {
    id: 'astrology',
    title: 'Астрология',
    symbol: '✦',
    description: 'Натальная карта и транзиты. Звёзды о характере и предстоящих циклах.',
  },
  {
    id: 'runes',
    title: 'Руны',
    symbol: 'ᚠ',
    description: 'Древние символы северной мудрости. Ясность в сложных вопросах.',
  },
];

export function getCategoryTabMeta(category: PracticeCategory): CategoryTabMeta {
  const found = CATEGORY_TABS.find((tab) => tab.id === category);
  if (!found) {
    throw new Error(`Unknown category: ${category}`);
  }
  return found;
}
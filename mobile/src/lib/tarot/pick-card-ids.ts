import { getTarotImageSource } from './tarotImageSources.generated';

/** Все id, для которых есть локальный asset (78 карт). */
export const ALL_TAROT_CARD_IDS: string[] = [
  'fool', 'magician', 'high-priestess', 'empress', 'emperor', 'hierophant', 'lovers', 'chariot',
  'strength', 'hermit', 'wheel-of-fortune', 'justice', 'hanged-man', 'death', 'temperance', 'devil',
  'tower', 'star', 'moon', 'sun', 'judgement', 'world',
  'cups-ace', 'cups-two', 'cups-three', 'cups-four', 'cups-five', 'cups-six', 'cups-seven',
  'cups-eight', 'cups-nine', 'cups-ten', 'cups-page', 'cups-knight', 'cups-queen', 'cups-king',
  'wands-ace', 'wands-two', 'wands-three', 'wands-four', 'wands-five', 'wands-six', 'wands-seven',
  'wands-eight', 'wands-nine', 'wands-ten', 'wands-page', 'wands-knight', 'wands-queen', 'wands-king',
  'swords-ace', 'swords-two', 'swords-three', 'swords-four', 'swords-five', 'swords-six',
  'swords-seven', 'swords-eight', 'swords-nine', 'swords-ten', 'swords-page', 'swords-knight',
  'swords-queen', 'swords-king',
  'pentacles-ace', 'pentacles-two', 'pentacles-three', 'pentacles-four', 'pentacles-five',
  'pentacles-six', 'pentacles-seven', 'pentacles-eight', 'pentacles-nine', 'pentacles-ten',
  'pentacles-page', 'pentacles-knight', 'pentacles-queen', 'pentacles-king',
].filter((id) => getTarotImageSource(id) != null);

export function pickUniqueTarotCardIds(count: number): string[] {
  const pool = [...ALL_TAROT_CARD_IDS];
  const picked: string[] = [];

  while (picked.length < count && pool.length > 0) {
    const index = Math.floor(Math.random() * pool.length);
    picked.push(pool[index]!);
    pool.splice(index, 1);
  }

  return picked;
}
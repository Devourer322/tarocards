import type { ImplementedReadingId } from '../practices/implemented-readings';

export type RootStackParamList = {
  MainTabs: undefined;
  Profile: undefined;
  Premium: undefined;
  History: undefined;
  Practice: { readingId: ImplementedReadingId };
};

export type MainTabParamList = {
  Tarot: undefined;
  Numerology: undefined;
  Astrology: undefined;
  Runes: undefined;
};
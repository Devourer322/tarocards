import type { ImplementedReadingId } from '../practices/implemented-readings';

export type RootStackParamList = {
  MainTabs: undefined;
  Profile: undefined;
  Practice: { readingId: ImplementedReadingId };
};

export type MainTabParamList = {
  Home: undefined;
  History: undefined;
};
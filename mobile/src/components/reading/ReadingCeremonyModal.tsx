import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import type { PracticeCategory } from '../../practices/implemented-readings';
import { getStageMessage } from '../../lib/reading/ceremony-copy';
import { ReadingCeremonyVisual } from './ReadingCeremonyVisual';

type CeremonyPhase = 'prepare' | 'spin' | 'lock';

type Props = {
  visible: boolean;
  category: PracticeCategory;
  ceremonyPhase: CeremonyPhase;
  prepStage: number;
  waitingForApi: boolean;
  focalValue: string;
  title: string;
};

export function ReadingCeremonyModal({
  visible,
  category,
  ceremonyPhase,
  prepStage,
  waitingForApi,
  focalValue,
  title,
}: Props) {
  const message = getStageMessage(category, prepStage, waitingForApi);
  const visualPhase: CeremonyPhase =
    ceremonyPhase === 'prepare' ? 'prepare' : ceremonyPhase === 'spin' ? 'spin' : 'lock';

  return (
    <Modal visible={visible} animationType="fade" transparent statusBarTranslucent>
      <View style={styles.backdrop}>
        <Text style={styles.eyebrow}>Практика</Text>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.visualSlot}>
          <ReadingCeremonyVisual
            category={category}
            phase={visualPhase}
            focalValue={focalValue}
          />
        </View>
        <Text style={styles.stageText}>{message}</Text>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 5, 14, 0.96)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  eyebrow: {
    color: 'rgba(232, 197, 71, 0.65)',
    letterSpacing: 4,
    fontSize: 10,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  title: {
    color: '#f5e6c8',
    fontSize: 22,
    fontWeight: '600',
    marginBottom: 32,
    textAlign: 'center',
  },
  visualSlot: {
    minHeight: 260,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  stageText: {
    color: '#c9b8e0',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    letterSpacing: 0.3,
  },
});
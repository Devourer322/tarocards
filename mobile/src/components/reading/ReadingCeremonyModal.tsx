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
  revealedTarotCardId?: string | null;
};

export function ReadingCeremonyModal({
  visible,
  category,
  ceremonyPhase,
  prepStage,
  waitingForApi,
  focalValue,
  title,
  revealedTarotCardId,
}: Props) {
  const message = getStageMessage(category, prepStage, waitingForApi);
  const visualPhase: CeremonyPhase =
    ceremonyPhase === 'prepare' ? 'prepare' : ceremonyPhase === 'spin' ? 'spin' : 'lock';

  return (
    <Modal visible={visible} animationType="fade" transparent statusBarTranslucent>
      <View style={styles.backdrop}>
        <View style={styles.panel}>
          <Text style={styles.eyebrow}>Практика</Text>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.visualSlot}>
            <ReadingCeremonyVisual
              category={category}
              phase={visualPhase}
              focalValue={focalValue}
              revealedTarotCardId={revealedTarotCardId}
            />
          </View>
          <Text style={styles.stageText}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 5, 14, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  panel: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(232, 197, 71, 0.22)',
    backgroundColor: '#1a1028',
    paddingHorizontal: 24,
    paddingVertical: 26,
    alignItems: 'center',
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
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  visualSlot: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  stageText: {
    color: '#c9b8e0',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    letterSpacing: 0.3,
  },
});
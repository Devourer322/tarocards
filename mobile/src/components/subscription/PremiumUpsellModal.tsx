import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ui } from '../../i18n/strings';
import type { RootStackParamList } from '../../navigation/types';

type Props = {
  visible: boolean;
  practiceTitle: string;
  onClose: () => void;
};

export function PremiumUpsellModal({ visible, practiceTitle, onClose }: Props) {
  const navigation = useNavigation();

  const openPremium = () => {
    onClose();
    navigation.getParent<NativeStackNavigationProp<RootStackParamList>>()?.navigate('Premium');
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card} onPress={(e) => e.stopPropagation()}>
          <Text style={styles.eyebrow}>{ui.premiumUpsellEyebrow}</Text>
          <Text style={styles.title}>{practiceTitle}</Text>
          <Text style={styles.body}>
            {ui.premiumUpsellBodyPrefix}
            <Text style={styles.bodyStrong}> «{practiceTitle}» </Text>
            {ui.premiumUpsellBodySuffix}
          </Text>
          <Pressable style={styles.primaryBtn} onPress={openPremium}>
            <Text style={styles.primaryBtnText}>{ui.premiumUpsellSubscribe}</Text>
          </Pressable>
          <Pressable style={styles.secondaryBtn} onPress={onClose}>
            <Text style={styles.secondaryBtnText}>{ui.premiumUpsellCancel}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(5, 0, 16, 0.85)',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: '#1a1028',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(212, 165, 116, 0.35)',
    paddingHorizontal: 22,
    paddingVertical: 26,
  },
  eyebrow: {
    color: 'rgba(232, 197, 71, 0.75)',
    fontSize: 10,
    letterSpacing: 3,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  title: {
    color: '#f5e6c8',
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 12,
  },
  body: {
    color: '#c9b8e0',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
  },
  bodyStrong: {
    color: '#e8c547',
    fontWeight: '600',
  },
  primaryBtn: {
    marginTop: 22,
    backgroundColor: '#e8c547',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#1a1028',
    fontWeight: '700',
    fontSize: 16,
  },
  secondaryBtn: {
    marginTop: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#a894c9',
    fontSize: 15,
  },
});
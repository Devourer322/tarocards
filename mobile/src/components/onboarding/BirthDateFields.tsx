import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { BirthDateParts } from '../../lib/onboarding/birth-date-parts';
import {
  digitsOnly,
  sanitizeBirthDayInput,
  sanitizeBirthMonthInput,
} from '../../lib/onboarding/birth-date-parts';

type Props = {
  value: BirthDateParts;
  onChange: (next: BirthDateParts) => void;
};

export function BirthDateFields({ value, onChange }: Props) {
  return (
    <View style={styles.root}>
      <View style={styles.field}>
        <Text style={styles.label}>День</Text>
        <TextInput
          style={styles.input}
          value={value.day}
          onChangeText={(text) =>
            onChange({ ...value, day: sanitizeBirthDayInput(text, value.day) })
          }
          placeholder="15"
          placeholderTextColor="#6d5a88"
          keyboardType="number-pad"
          maxLength={2}
          returnKeyType="next"
        />
      </View>
      <View style={styles.field}>
        <Text style={styles.label}>Месяц</Text>
        <TextInput
          style={styles.input}
          value={value.month}
          onChangeText={(text) =>
            onChange({ ...value, month: sanitizeBirthMonthInput(text, value.month) })
          }
          placeholder="8"
          placeholderTextColor="#6d5a88"
          keyboardType="number-pad"
          maxLength={2}
          returnKeyType="next"
        />
      </View>
      <View style={[styles.field, styles.fieldYear]}>
        <Text style={styles.label}>Год</Text>
        <TextInput
          style={styles.input}
          value={value.year}
          onChangeText={(text) => onChange({ ...value, year: digitsOnly(text, 4) })}
          placeholder="1995"
          placeholderTextColor="#6d5a88"
          keyboardType="number-pad"
          maxLength={4}
          returnKeyType="done"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 16,
  },
  field: {
    flex: 1,
  },
  fieldYear: {
    flex: 1.35,
  },
  label: {
    color: '#c9b8e0',
    marginBottom: 6,
    fontSize: 13,
  },
  input: {
    backgroundColor: '#1a1028',
    borderWidth: 1,
    borderColor: '#3a2558',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    color: '#f5e6c8',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
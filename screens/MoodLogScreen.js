import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { notify } from '../utils/notify';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from "../theme/fonts";

const moods = [
  { label: 'Great', icon: 'sunny-outline' },
  { label: 'Good', icon: 'happy-outline' },
  { label: 'Okay', icon: 'remove-circle-outline' },
  { label: 'Bad', icon: 'sad-outline' },
  { label: 'Awful', icon: 'rainy-outline' },
];

export default function MoodLogScreen({ onMoodSaved }) {
  const [selectedMood, setSelectedMood] = useState('Good');
  const [note, setNote] = useState('');

  const canSave = useMemo(() => selectedMood && note.trim().length > 0, [selectedMood, note]);

  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!selectedMood || saving) return;
    setSaving(true);
    const res = await onMoodSaved?.(selectedMood, note);
    setSaving(false);
    if (res && !res.ok) {
      notify('Not saved', res.message);
      return;
    }
    notify('Saved', 'Your mood check-in has been added to Insights.');
    setNote('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Mood Log</Text>
      <Text style={styles.subtitle}>Quick check-in for today</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>How are you feeling?</Text>

        <View style={styles.moodGrid}>
          {moods.map((m) => {
            const active = m.label === selectedMood;
            return (
              <TouchableOpacity
                key={m.label}
                style={[styles.moodPill, active && styles.moodPillActive]}
                onPress={() => setSelectedMood(m.label)}
                activeOpacity={0.85}
              >
                <Ionicons
                  name={m.icon}
                  size={18}
                  color={active ? '#fff' : colors.textMain}
                />
                <Text style={[styles.moodText, active && styles.moodTextActive]}>
                  {m.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <Text style={styles.inputLabel}>What’s behind this feeling?</Text>
        <View style={styles.textBox}>
          <TextInput
            placeholder="Write a few lines... (example: I’m tired and stressed from work)"
            placeholderTextColor={colors.textSubtle}
            multiline
            value={note}
            onChangeText={setNote}
            style={styles.textInput}
          />
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
          onPress={handleSave}
          disabled={!canSave || saving}
          activeOpacity={0.9}
        >
          <Ionicons name="checkmark-circle-outline" size={18} color="#fff" />
          <Text style={styles.saveText}>Save check-in</Text>
        </TouchableOpacity>

        <Text style={styles.helper}>
          Tip: even 1–2 sentences is enough. Your notes help Insights show patterns.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  title: {
    fontFamily: fonts.title,
    fontSize: 28,
    color: colors.textMain,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSubtle,
    marginTop: 4,
    marginBottom: 14,
  },
  card: {
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardTitle: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    color: colors.textMain,
    marginBottom: 12,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  moodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  moodPillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  moodText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textMain,
  },
  moodTextActive: {
    color: '#fff',
  },
  inputLabel: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textSubtle,
    marginTop: 6,
    marginBottom: 8,
  },
  textBox: {
    height: 160,
    borderRadius: 16,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  textInput: {
    fontFamily: fonts.regular,
    flex: 1,
    textAlignVertical: 'top',
    fontSize: 16,
    color: colors.textMain,
  },
  saveBtn: {
    marginTop: 12,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  saveBtnDisabled: {
    opacity: 0.5,
  },
  saveText: {
    fontFamily: fonts.bold,
    color: '#fff',
    fontSize: 14,
  },
  helper: {
    fontFamily: fonts.regular,
    marginTop: 10,
    fontSize: 12,
    color: colors.textSubtle,
    lineHeight: 16,
  },
});

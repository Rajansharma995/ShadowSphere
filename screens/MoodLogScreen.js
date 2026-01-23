// screens/MoodLogScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { colors } from '../theme/colors';

const moods = ['Great', 'Good', 'Okay', 'Bad', 'Awful'];

const MoodLogScreen = ({ onMoodSaved }) => {
  const [selectedMood, setSelectedMood] = useState('Good');
  const [note, setNote] = useState('');

  const handleReflect = () => {
    if (onMoodSaved) {
      onMoodSaved(selectedMood, note); // 👈 send mood + note to App
    }
    // optional: clear the note after saving
    // setNote('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>How are you feeling today?</Text>

      <View style={styles.chipsRow}>
        {moods.map((mood) => (
          <MoodChip
            key={mood}
            label={mood}
            active={mood === selectedMood}
            onPress={() => setSelectedMood(mood)}
          />
        ))}
      </View>

      <View style={styles.textBox}>
        <TextInput
          placeholder="Describe your feelings..."
          placeholderTextColor={colors.textSubtle}
          multiline
          value={note}
          onChangeText={setNote}
          style={styles.textInput}
        />
      </View>

      <TouchableOpacity style={styles.linkButton} onPress={handleReflect}>
        <Text style={styles.linkText}>
          Reflect on this day (mood: {selectedMood})
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const MoodChip = ({ label, active, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    <View
      style={[
        styles.chip,
        active && {
          backgroundColor: colors.primary,
          borderColor: colors.primary,
        },
      ]}
    >
      <Text
        style={[
          styles.chipText,
          active && { color: '#FFFFFF', fontWeight: '500' },
        ]}
      >
        {label}
      </Text>
    </View>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 55,
    paddingHorizontal: 24,
  },
  heading: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textMain,
    marginBottom: 16,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  chipText: {
    fontSize: 14,
    color: colors.textMain,
  },
  textBox: {
    width: '100%',
    height: 220,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  textInput: {
    flex: 1,
    textAlignVertical: 'top',
    fontSize: 14,
    color: colors.textMain,
  },
  linkButton: {
    marginTop: 12,
  },
  linkText: {
    color: colors.primary,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});

export default MoodLogScreen;

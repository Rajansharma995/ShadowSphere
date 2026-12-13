import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from "../theme/fonts";

const TOOLS = [
  {
    key: 'Breathing',
    title: 'Breathing Exercise',
    description: 'Slow your breathing and calm your nervous system.',
    icon: 'leaf-outline',
    steps: ['Breathe in through your nose for 4 seconds.', 'Hold gently for 4 seconds.', 'Breathe out slowly for 6 seconds.', 'Repeat 5 times.'],
  },
  {
    key: 'Reflection',
    title: 'Guided Reflection',
    description: 'Think through what you’re feeling with gentle prompts.',
    icon: 'book-outline',
    steps: ['What am I feeling right now?', 'What might be causing it?', 'What do I need in this moment?', 'What is one small kind thing I can do for myself?'],
  },
  {
    key: 'Grounding',
    title: 'Grounding Tool',
    description: 'Reconnect with the present moment.',
    icon: 'earth-outline',
    steps: ['Name 5 things you can see.', '4 things you can touch.', '3 things you can hear.', '2 things you can smell.', '1 thing you can taste.'],
  },
];

export default function ToolsScreen({ onToolSelect }) {
  const [selectedTool, setSelectedTool] = useState(null);

  const handleStart = (tool) => {
    setSelectedTool(tool.key);
    onToolSelect?.(tool.title);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Tools</Text>
      <Text style={styles.subtitle}>Simple tools to support your wellbeing</Text>

      <View style={styles.list}>
        {TOOLS.map((tool) => {
          const active = selectedTool === tool.key;

          return (
            <View
              key={tool.key}
              style={[
                styles.card,
                active && styles.cardActive,
              ]}
            >
              <View style={styles.cardHeader}>
                <Ionicons
                  name={tool.icon}
                  size={22}
                  color={active ? '#fff' : colors.primary}
                />
                <Text
                  style={[
                    styles.cardTitle,
                    active && styles.cardTitleActive,
                  ]}
                >
                  {tool.title}
                </Text>
              </View>

              <Text
                style={[
                  styles.cardDesc,
                  active && styles.cardDescActive,
                ]}
              >
                {tool.description}
              </Text>

              {active && (
                <View style={styles.steps}>
                  {tool.steps.map((step, i) => (
                    <Text key={i} style={styles.stepText}>
                      {i + 1}. {step}
                    </Text>
                  ))}
                </View>
              )}

              <TouchableOpacity
                style={[
                  styles.startBtn,
                  active && styles.startBtnActive,
                ]}
                onPress={() => (active ? setSelectedTool(null) : handleStart(tool))}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.startText,
                    active && styles.startTextActive,
                  ]}
                >
                  {active ? 'Done' : 'Start'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>

      <Text style={styles.helper}>
        Your last used tool will appear in Insights and Profile.
      </Text>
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
  steps: {
    gap: 6,
    marginBottom: 12,
  },
  stepText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: '#fff',
    lineHeight: 20,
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
  list: {
    gap: 14,
  },
  card: {
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  cardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 6,
  },
  cardTitle: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.textMain,
  },
  cardTitleActive: {
    color: '#fff',
  },
  cardDesc: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSubtle,
    marginBottom: 12,
    lineHeight: 18,
  },
  cardDescActive: {
    color: '#f2f2f2',
  },
  startBtn: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  startBtnActive: {
    borderColor: '#fff',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  startText: {
    fontFamily: fonts.semibold,
    fontSize: 13,
    color: colors.primary,
  },
  startTextActive: {
    color: '#fff',
  },
  helper: {
    fontFamily: fonts.regular,
    marginTop: 16,
    fontSize: 12,
    color: colors.textSubtle,
    textAlign: 'center',
  },
});

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

const TOOLS = [
  {
    key: 'Breathing',
    title: 'Breathing Exercise',
    description: 'Slow your breathing and calm your nervous system.',
    icon: 'leaf-outline',
  },
  {
    key: 'Reflection',
    title: 'Guided Reflection',
    description: 'Think through what you’re feeling with gentle prompts.',
    icon: 'book-outline',
  },
  {
    key: 'Grounding',
    title: 'Grounding Tool',
    description: 'Reconnect with the present moment.',
    icon: 'earth-outline',
  },
];

export default function ToolsScreen({ onToolSelect }) {
  const [selectedTool, setSelectedTool] = useState(null);

  const handleStart = (tool) => {
    setSelectedTool(tool.key);
    onToolSelect?.(tool.title);
  };

  return (
    <View style={styles.container}>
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

              <TouchableOpacity
                style={[
                  styles.startBtn,
                  active && styles.startBtnActive,
                ]}
                onPress={() => handleStart(tool)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.startText,
                    active && styles.startTextActive,
                  ]}
                >
                  {active ? 'Active' : 'Start'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>

      <Text style={styles.helper}>
        Your last used tool will appear in Insights and Profile.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 55,
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.textMain,
  },
  subtitle: {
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
    fontSize: 16,
    fontWeight: '600',
    color: colors.textMain,
  },
  cardTitleActive: {
    color: '#fff',
  },
  cardDesc: {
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
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  startTextActive: {
    color: '#fff',
  },
  helper: {
    marginTop: 16,
    fontSize: 12,
    color: colors.textSubtle,
    textAlign: 'center',
  },
});

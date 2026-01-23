// screens/ToolsScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const tools = [
  {
    name: 'Deep Breathing',
    description: 'A short guided breathing exercise to slow your heart rate and calm your mind.',
  },
  {
    name: 'Mindful Grounding',
    description: 'Notice your senses and surroundings to bring yourself back to the present moment.',
  },
  {
    name: 'Body Scan',
    description: 'Gently check in with different parts of your body to release tension.',
  },
  {
    name: 'Reflection Prompts',
    description: 'Simple questions to help you explore what you’re feeling and why.',
  },
];

const ToolsScreen = ({ onToolSelect }) => {
  const [selectedTool, setSelectedTool] = useState(null);

  const handleSelect = (tool) => {
    setSelectedTool(tool);
    if (onToolSelect) {
      onToolSelect(tool.name);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tools</Text>
      <Text style={styles.subtitle}>
        Choose a tool to help you feel calmer.
      </Text>

      <View style={styles.grid}>
        {tools.map((tool) => (
          <TouchableOpacity
            key={tool.name}
            style={[
              styles.card,
              selectedTool?.name === tool.name && styles.cardActive,
            ]}
            onPress={() => handleSelect(tool)}
          >
            <Text style={styles.cardText}>{tool.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {selectedTool && (
        <View style={styles.detailBox}>
          <Text style={styles.detailTitle}>{selectedTool.name}</Text>
          <Text style={styles.detailDescription}>
            {selectedTool.description}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 55,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textMain,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSubtle,
    marginTop: 4,
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'flex-start',
  },
  card: {
    width: '47%',
    height: 110,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  cardActive: {
    borderColor: colors.primary,
  },
  cardText: {
    fontSize: 14,
    color: colors.textMain,
    textAlign: 'center',
  },
  detailBox: {
    marginTop: 20,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textMain,
    marginBottom: 6,
  },
  detailDescription: {
    fontSize: 14,
    color: colors.textSubtle,
    lineHeight: 20,
  },
});

export default ToolsScreen;

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { fonts } from "../theme/fonts";

// onNavigate comes from App.js 
const HomeScreen = ({ onNavigate }) => {
  return (
    <View style={styles.container}>
      <View style={styles.leftColumn}>
        <Text style={styles.title}>ShadowSphere</Text>
        <Text style={styles.subtitle}>Welcome</Text>
        <Text style={styles.prompt}>How would you like to begin?</Text>
      </View>

      <View style={styles.buttonsColumn}>
        <ShadowButton
          label="Reflect"
          onPress={() => onNavigate && onNavigate('MoodLog')}
        />
        <ShadowButton
          label="Track"
          onPress={() => onNavigate && onNavigate('Insights')}
        />
        <ShadowButton
          label="Calm"
          onPress={() => onNavigate && onNavigate('Tools')}
        />
      </View>
    </View>
  );
};

const ShadowButton = ({ label, onPress }) => (
  <TouchableOpacity style={styles.button} onPress={onPress}>
    <Text style={styles.buttonText}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingTop: 55,
  },
  leftColumn: {
    alignItems: 'flex-start',
  },
  title: {
    fontFamily: fonts.title,
    fontSize: 32,
    color: colors.textMain,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.textSubtle,
    marginBottom: 16,
  },
  prompt: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSubtle,
  },
  buttonsColumn: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  button: {
    width: '70%',
    paddingVertical: 14,
    borderRadius: 999,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.textMain,
  },
});

export default HomeScreen;

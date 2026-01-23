// screens/ProfileScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';

const ProfileScreen = ({ lastMood, reflectionCount, lastTool, user, onLogout }) => {
  const moodText = lastMood || 'No mood logged yet';
  const reflectionsText =
    reflectionCount > 0
      ? `${reflectionCount} reflection${reflectionCount > 1 ? 's' : ''}`
      : 'No reflections yet';
  const toolText = lastTool || 'No tool used yet';

  const displayName = user?.name || 'Shadow Explorer';
  const displayEmail = user?.email || 'Not set';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Your ShadowSphere overview</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Account</Text>

        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{displayName}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{displayEmail}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Mood & tools summary</Text>

        <Text style={styles.label}>Most recent mood</Text>
        <Text style={styles.value}>{moodText}</Text>

        <Text style={styles.label}>Reflections logged</Text>
        <Text style={styles.value}>{reflectionsText}</Text>

        <Text style={styles.label}>Most recent tool</Text>
        <Text style={styles.value}>{toolText}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Notes</Text>
        <Text style={styles.valueSmall}>
          • Try to check in with yourself at least once a day.{'\n'}
          • Small steps still count as progress.{'\n'}
          • You can always come back here to see how you’ve been doing.
        </Text>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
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
  card: {
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textMain,
    marginBottom: 8,
  },
  label: {
    fontSize: 12,
    color: colors.textSubtle,
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.textMain,
  },
  valueSmall: {
    fontSize: 14,
    color: colors.textMain,
    marginTop: 4,
    lineHeight: 20,
  },
  logoutButton: {
    marginTop: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 14,
    color: colors.primary,
    fontWeight: '500',
  },
});

export default ProfileScreen;

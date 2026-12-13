import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from "../theme/fonts";

export default function ProfileScreen({
  user,
  lastMood,
  reflectionCount,
  lastTool,
  onLogout,
}) {
  const name = user?.name || 'Shadow Explorer';
  const email = user?.email || 'No email';

  const moodText = lastMood || 'Not logged yet';
  const reflectionText =
    reflectionCount > 0 ? `${reflectionCount}` : '0';
  const toolText = lastTool || 'None yet';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Your account & progress</Text>

      {/* User header */}
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={22} color="#fff" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.email}>{email}</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <StatBox
          icon="happy-outline"
          label="Mood"
          value={moodText}
        />
        <StatBox
          icon="sparkles-outline"
          label="Reflections"
          value={reflectionText}
        />
      </View>

      <View style={{ marginTop: 12 }}>
        <StatWide
          icon="leaf-outline"
          label="Last used tool"
          value={toolText}
        />
      </View>

      {/* Tip card */}
      <View style={styles.tipCard}>
        <Ionicons name="moon-outline" size={18} color={colors.primary} />
        <Text style={styles.tipText}>
          Keep logging small check-ins. Over a week, you’ll start seeing patterns in Insights.
        </Text>
      </View>

      {/* Logout */}
      <TouchableOpacity
        style={styles.logoutBtn}
        onPress={onLogout}
        activeOpacity={0.85}
      >
        <Ionicons name="log-out-outline" size={18} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function StatBox({ icon, label, value }) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statTop}>
        <Ionicons name={icon} size={18} color={colors.primary} />
        <Text style={styles.statLabel}>{label}</Text>
      </View>
      <Text style={styles.statValue} numberOfLines={2}>{value}</Text>
    </View>
  );
}

function StatWide({ icon, label, value }) {
  return (
    <View style={styles.wideCard}>
      <View style={styles.statTop}>
        <Ionicons name={icon} size={18} color={colors.primary} />
        <Text style={styles.statLabel}>{label}</Text>
      </View>
      <Text style={styles.wideValue} numberOfLines={2}>{value}</Text>
    </View>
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

  headerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.textMain,
  },
  email: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textSubtle,
    marginTop: 2,
  },

  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  wideCard: {
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
  },
  statTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  statLabel: {
    fontFamily: fonts.semibold,
    fontSize: 12,
    color: colors.textSubtle,
  },
  statValue: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.textMain,
  },
  wideValue: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.textMain,
    lineHeight: 18,
  },

  tipCard: {
    marginTop: 14,
    borderRadius: 18,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  tipText: {
    fontFamily: fonts.regular,
    flex: 1,
    fontSize: 13,
    color: colors.textSubtle,
    lineHeight: 18,
  },

  logoutBtn: {
    marginTop: 18,
    backgroundColor: colors.primary,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  logoutText: {
    fontFamily: fonts.bold,
    color: '#fff',
    fontSize: 14,
  },
});

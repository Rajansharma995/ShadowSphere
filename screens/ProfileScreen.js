import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';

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
    <View style={styles.container}>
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
    </View>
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
    fontSize: 16,
    fontWeight: '700',
    color: colors.textMain,
  },
  email: {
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
    fontSize: 12,
    color: colors.textSubtle,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 15,
    color: colors.textMain,
    fontWeight: '700',
  },
  wideValue: {
    fontSize: 14,
    color: colors.textMain,
    fontWeight: '600',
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
    color: '#fff',
    fontWeight: '800',
    fontSize: 14,
  },
});

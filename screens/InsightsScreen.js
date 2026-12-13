import React, { useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { fonts } from "../theme/fonts";

const moodScores = {
  Great: 5,
  Good: 4,
  Okay: 3,
  Bad: 2,
  Awful: 1,
};

function formatDay(ts) {
  try {
    const d = new Date(ts);
    return d.toLocaleDateString(undefined, { weekday: 'short' }); // Mon, Tue...
  } catch {
    return '';
  }
}

export default function InsightsScreen({
  lastMood,
  reflectionCount,
  lastTool,
  moodHistory,
  chatHistory,
}) {
  const history = Array.isArray(moodHistory) ? moodHistory : [];
  const hasHistory = history.length > 0;

  const lastEntry = hasHistory ? history[history.length - 1] : null;
  const lastNote =
    lastEntry?.note && lastEntry.note.trim().length > 0
      ? lastEntry.note.trim()
      : '';

  const latestMsg = useMemo(() => {
    const arr = Array.isArray(chatHistory) ? chatHistory : [];
    return arr.length ? arr[arr.length - 1] : null;
  }, [chatHistory]);

  const chartData = useMemo(() => {
    const last7 = history.slice(-7);
    return last7.map((entry) => {
      const score = moodScores[entry.mood] || 3;
      return {
        id: entry.id,
        mood: entry.mood,
        score,
        day: formatDay(entry.timestamp),
        note: entry.note || '',
      };
    });
  }, [history]);

  const moodText = lastMood || 'No mood logged yet';
  const reflectionsText =
    reflectionCount > 0
      ? `${reflectionCount} reflection${reflectionCount > 1 ? 's' : ''} logged`
      : 'No reflections yet';
  const toolText = lastTool || 'No tool used yet';

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Insights</Text>
      <Text style={styles.subtitle}>Your week at a glance</Text>

      {/* Mood trend */}
      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Ionicons name="stats-chart-outline" size={18} color={colors.textMain} />
          <Text style={styles.panelTitle}>Mood trend</Text>
        </View>

        {hasHistory ? (
          <>
            <View style={styles.chartRow}>
              {chartData.map((item, idx) => {
                const height = 20 + item.score * 18; // 38..110
                const isLast = idx === chartData.length - 1;
                return (
                  <View key={item.id || idx} style={styles.barWrap}>
                    <View
                      style={[
                        styles.bar,
                        { height },
                        isLast && styles.barActive,
                      ]}
                    />
                    <Text style={styles.barDay}>{item.day}</Text>
                  </View>
                );
              })}
            </View>

            <Text style={styles.caption}>
              Higher bars = better mood. Your latest check-in is highlighted.
            </Text>
          </>
        ) : (
          <Text style={styles.emptyText}>
            No mood check-ins yet. Log your mood to see trends here.
          </Text>
        )}
      </View>

      {/* Latest check-in */}
      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Ionicons name="happy-outline" size={18} color={colors.textMain} />
          <Text style={styles.panelTitle}>Latest check-in</Text>
        </View>

        <Text style={styles.bigValue}>{moodText}</Text>

        {lastNote ? (
          <Text style={styles.noteText} numberOfLines={4}>
            “{lastNote}”
          </Text>
        ) : (
          <Text style={styles.muted}>
            No note saved yet. Add a short note in Mood Log for better insights.
          </Text>
        )}
      </View>

      {/* Latest ShadowChat */}
      <View style={styles.panel}>
        <View style={styles.panelHeader}>
          <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.textMain} />
          <Text style={styles.panelTitle}>Latest ShadowChat</Text>
        </View>

        {latestMsg ? (
          <Text style={styles.noteText} numberOfLines={3}>
            {latestMsg.role === 'user' ? 'You: ' : 'Shadow: '}
            {latestMsg.content}
          </Text>
        ) : (
          <Text style={styles.muted}>
            No chats yet. Open ShadowChat and send a message.
          </Text>
        )}
      </View>

      {/* Quick stats */}
      <View style={styles.statsGrid}>
        <StatCard icon="sparkles-outline" label="Activity" value={reflectionsText} />
        <StatCard icon="leaf-outline" label="Last tool" value={toolText} />
      </View>
    </ScrollView>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <View style={styles.statCard}>
      <View style={styles.statTop}>
        <Ionicons name={icon} size={18} color={colors.primary} />
        <Text style={styles.statLabel}>{label}</Text>
      </View>
      <Text style={styles.statValue} numberOfLines={2}>
        {value}
      </Text>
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
    paddingBottom: 28,
    gap: 12,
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
    marginBottom: 6,
  },
  panel: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
  },
  panelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  panelTitle: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.textMain,
  },
  emptyText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textSubtle,
    paddingVertical: 16,
  },
  chartRow: {
    height: 140,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  barWrap: {
    width: 28,
    alignItems: 'center',
  },
  bar: {
    width: 14,
    borderRadius: 999,
    backgroundColor: colors.border,
  },
  barActive: {
    backgroundColor: colors.primary,
  },
  barDay: {
    fontFamily: fonts.regular,
    marginTop: 6,
    fontSize: 11,
    color: colors.textSubtle,
  },
  caption: {
    fontFamily: fonts.regular,
    marginTop: 10,
    fontSize: 12,
    color: colors.textSubtle,
  },
  bigValue: {
    fontFamily: fonts.title,
    fontSize: 22,
    color: colors.textMain,
    marginBottom: 8,
  },
  noteText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textMain,
    lineHeight: 20,
  },
  muted: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textSubtle,
    lineHeight: 18,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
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
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.textMain,
    lineHeight: 18,
  },
});

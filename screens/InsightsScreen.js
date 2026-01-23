// screens/InsightsScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

// Map moods to a numeric score for bar height
const moodScores = {
  Great: 5,
  Good: 4,
  Okay: 3,
  Bad: 2,
  Awful: 1,
};

const InsightsScreen = ({
  lastMood,
  reflectionCount,
  lastTool,
  moodHistory,
  chatHistory,
}) => {
  const moodText = lastMood || 'No mood logged yet';

  const reflectionsText =
    reflectionCount > 0
      ? `${reflectionCount} reflection${reflectionCount > 1 ? 's' : ''} logged`
      : 'No reflections yet';

  const toolText = lastTool || 'No tool used yet';

  const history = Array.isArray(moodHistory) ? moodHistory : [];
  const hasHistory = history.length > 0;
  const lastEntry = hasHistory ? history[history.length - 1] : null;

  // Last reflection note (shortened so it fits nicely in card)
  let lastNoteText = 'No note saved yet';
  if (lastEntry && lastEntry.note && lastEntry.note.trim().length > 0) {
    const trimmed = lastEntry.note.trim();
    lastNoteText = trimmed.length > 70 ? trimmed.slice(0, 67) + '...' : trimmed;
  }

  // Latest chat message (from ShadowChat)
  const chats = Array.isArray(chatHistory) ? chatHistory : [];
  const latestMsg = chats.length ? chats[chats.length - 1] : null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Insights</Text>
      <Text style={styles.subtitle}>This week at a glance</Text>

      {/* Mood trend chart */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>Mood trend (recent check-ins)</Text>

        {hasHistory ? (
          <>
            <View style={styles.chartBarsRow}>
              {history.map((entry, index) => {
                const score = moodScores[entry.mood] || 3;
                const barHeight = 20 + score * 15; // basic scaling

                return (
                  <View key={entry.id || index} style={styles.barWrapper}>
                    <View style={[styles.bar, { height: barHeight }]} />
                    <Text style={styles.barLabel}>{entry.mood}</Text>
                  </View>
                );
              })}
            </View>

            <Text style={styles.chartCaption}>
              Higher bars represent better moods (Great / Good). Lower bars show tougher days.
            </Text>
          </>
        ) : (
          <Text style={styles.chartEmptyText}>
            Log a few moods in the Mood Log to see your trend here.
          </Text>
        )}
      </View>

      {/* Latest ShadowChat (ALWAYS VISIBLE - not tied to moodHistory) */}
      <View style={styles.chatCard}>
        <Text style={styles.chatTitle}>Latest ShadowChat</Text>

        {latestMsg ? (
          <Text style={styles.chatText} numberOfLines={3}>
            {latestMsg.role === 'user' ? 'You: ' : 'Shadow: '}
            {latestMsg.content}
          </Text>
        ) : (
          <Text style={styles.chatTextMuted}>
            No chat messages yet. Try ShadowChat.
          </Text>
        )}
      </View>

      {/* Summary cards */}
      <View style={styles.cardsGrid}>
        <InsightCard label="Most recent mood" value={moodText} />
        <InsightCard label="Reflection activity" value={reflectionsText} />
        <InsightCard label="Most recent tool" value={toolText} />
        <InsightCard label="Last reflection note" value={lastNoteText} />
      </View>
    </View>
  );
};

const InsightCard = ({ label, value }) => (
  <View style={styles.card}>
    <Text style={styles.cardLabel}>{label}</Text>
    <Text style={styles.cardValue}>{value}</Text>
  </View>
);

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

  // Chart
  chartContainer: {
    width: '100%',
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 12,
    color: colors.textSubtle,
    marginBottom: 8,
  },
  chartBarsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    paddingHorizontal: 4,
    paddingBottom: 4,
    height: 150,
  },
  barWrapper: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 2,
  },
  bar: {
    width: 14,
    borderRadius: 7,
    backgroundColor: colors.primary,
  },
  barLabel: {
    fontSize: 10,
    color: colors.textSubtle,
    marginTop: 4,
    textAlign: 'center',
  },
  chartCaption: {
    fontSize: 11,
    color: colors.textSubtle,
    marginTop: 4,
    textAlign: 'center',
  },
  chartEmptyText: {
    fontSize: 12,
    color: colors.textSubtle,
    textAlign: 'center',
    paddingVertical: 24,
  },

  // Latest chat card (full width)
  chatCard: {
    width: '100%',
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 16,
  },
  chatTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMain,
    marginBottom: 6,
  },
  chatText: {
    fontSize: 14,
    color: colors.textMain,
    lineHeight: 20,
  },
  chatTextMuted: {
    fontSize: 14,
    color: colors.textSubtle,
  },

  // Cards grid
  cardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  card: {
    width: '47%',
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 12,
  },
  cardLabel: {
    fontSize: 12,
    color: colors.textSubtle,
  },
  cardValue: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 4,
    color: colors.textMain,
  },
});

export default InsightsScreen;

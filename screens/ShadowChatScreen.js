// screens/ShadowChatScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';

const ShadowChatScreen = () => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState('Reflect');
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: 'ai',
      text: 'Hi, I’m Shadow. I’m here to listen. 🌙 What’s on your mind?',
    },
  ]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = {
      id: Date.now(),
      from: 'user',
      text: trimmed,
    };

    const replyText = getReply(trimmed, mode);

    const aiMessage = {
      id: Date.now() + 1,
      from: 'ai',
      text: replyText,
    };

    setMessages((prev) => [...prev, userMessage, aiMessage]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Shadow</Text>
      </View>

      {/* Chat area */}
      <View style={styles.chatContainer}>
        <ScrollView
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageBubble,
                msg.from === 'user' ? styles.userBubble : styles.aiBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  msg.from === 'user' && { color: '#FFFFFF' },
                ]}
              >
                {msg.text}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Input + mode + send */}
      <View style={styles.bottomArea}>
        <View className="modeRow" style={styles.modeRow}>
          <ModePill
            label="Reflect"
            active={mode === 'Reflect'}
            onPress={() => setMode('Reflect')}
          />
          <ModePill
            label="Casual"
            active={mode === 'Casual'}
            onPress={() => setMode('Casual')}
          />
        </View>

        <View style={styles.inputRow}>
          <View style={styles.inputBox}>
            <TextInput
              placeholder="Type or speak your thoughts..."
              placeholderTextColor={colors.textSubtle}
              multiline
              value={input}
              onChangeText={setInput}
              style={styles.input}
            />
            <Text style={styles.micIcon}>🎙️</Text>
          </View>

          <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
            <Text style={styles.sendText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

// Simple rule-based replies based on keywords + mode
function getReply(text, mode) {
  const t = text.toLowerCase();
  const reflective = mode === 'Reflect';

  // helper to pick a random sentence from a list
  const pick = (options) => options[Math.floor(Math.random() * options.length)];

  // feeling low / sad
  if (t.includes('low') || t.includes('sad') || t.includes('down')) {
    return reflective
      ? pick([
          "It makes sense you’re feeling low. If you had to guess, what’s been weighing on you the most lately?",
          "That sounds really heavy to carry. When did you first start feeling this way?",
        ])
      : pick([
          "I’m sorry you’re feeling low. That’s really tough. Want to tell me a bit more about what happened?",
          "That does sound rough. I’m glad you said something instead of keeping it all inside.",
        ]);
  }

  // feeling sick / unwell
  if (t.includes('sick') || t.includes('unwell') || t.includes('ill')) {
    return reflective
      ? pick([
          "You sound really worn down. How long have you been feeling unwell?",
          "Your body might be asking for rest. What have the last few days been like for you?",
        ])
      : pick([
          "I’m sorry you’re feeling sick. Make sure you rest and let a trusted adult or doctor know how you’re feeling.",
          "Feeling unwell on top of everything else can be really hard. I hope you can take it easy and look after yourself.",
        ]);
  }

  // no motivation / don't want to work/study
  if (
    t.includes("don t want to work") ||
    t.includes("dont want to work") ||
    t.includes("don’t want to work") ||
    t.includes('no motivation') ||
    t.includes('tired of work') ||
    t.includes('tired of studying') ||
    t.includes('burnt out') ||
    t.includes('burned out') ||
    t.includes('lazy')
  ) {
    return reflective
      ? pick([
          "It sounds like your motivation is really low right now. What do you think is draining you the most?",
          "Feeling like you don’t want to work can be a sign you’re overloaded. If you could change one small thing about your day, what would it be?",
        ])
      : pick([
          "That feeling of not wanting to work is more common than you think. Maybe breaking things into tiny steps could help a little.",
          "It sounds like you’ve been pushing yourself a lot. Taking short breaks and being kind to yourself is okay.",
        ]);
  }

  // anxious / nervous / worried
  if (t.includes('anxious') || t.includes('nervous') || t.includes('worried')) {
    return reflective
      ? pick([
          "Feeling anxious can be really draining. What’s the main thing your mind keeps coming back to?",
          "Anxiety often shows up when something feels uncertain or important. What part of this feels the scariest to you?",
        ])
      : pick([
          "Anxiety can feel like your brain won’t stop racing. I’m here with you — what’s making you feel that way right now?",
          "That sounds really stressful. Sometimes even writing it out like you did is a strong first step.",
        ]);
  }

  // angry / frustrated
  if (t.includes('angry') || t.includes('mad') || t.includes('frustrated')) {
    return reflective
      ? pick([
          "Your anger might be trying to tell you that something feels unfair. What do you think that might be?",
          "It sounds like something crossed a line for you. What part of it bothered you the most?",
        ])
      : pick([
          "That does sound really frustrating. Want to vent more about it?",
          "Totally fair to feel that way. Do you want to unpack what happened a bit more?",
        ]);
  }

  // tired / exhausted
  if (t.includes('tired') || t.includes('exhausted')) {
    return reflective
      ? pick([
          "You sound really worn out. Is this more emotional tiredness, physical tiredness, or both?",
          "Being tired all the time can be a sign you’re carrying a lot. What’s been taking most of your energy lately?",
        ])
      : pick([
          "You’ve probably been juggling a lot. Getting some rest and small breaks could help a bit.",
          "That sounds exhausting. Even doing small things counts when your energy is low.",
        ]);
  }

  // lonely / alone
  if (t.includes('lonely') || t.includes('alone')) {
    return reflective
      ? pick([
          "Feeling lonely can really hurt. When do you notice that feeling show up the most?",
          "Sometimes loneliness makes everything feel heavier. Is there anyone you wish you could talk to right now?",
        ])
      : pick([
          "I’m really glad you said something instead of keeping it to yourself. You deserve support and connection.",
          "Feeling alone is hard. Reaching out like this is a brave step.",
        ]);
  }

  // happy / excited / good
  if (t.includes('happy') || t.includes('excited') || t.includes('good')) {
    return reflective
      ? pick([
          "I’m glad you’re feeling good. What do you think helped you feel this way today?",
          "Noticing good moments is powerful. What’s one thing you’d like to remember about today?",
        ])
      : pick([
          "That’s really nice to hear! ✨ What made your day better?",
          "Love that for you! Tell me more about what went well.",
        ]);
  }

  // questions (ends with ?)
  if (t.trim().endsWith('?')) {
    return reflective
      ? pick([
          "That’s a really thoughtful question. What do *you* think might be one possible answer?",
          "It’s good you’re asking that. If you imagine giving advice to a friend with the same question, what would you say?",
        ])
      : pick([
          "That’s a good question. I might not know everything, but I can think it through with you.",
          "Interesting question. What made you start wondering about that?",
        ]);
  }

  // default reply
  return reflective
    ? pick([
        "Thank you for sharing that with me. If you look at what you wrote, what part feels the most important to you right now?",
        "I’m really glad you put that into words. What do you feel you need most at this moment?",
      ])
    : pick([
        "I hear you. That sounds like a lot to handle. I’m here while you untangle it.",
        "That’s a lot for one person to carry. You don’t have to figure it all out at once.",
      ]);
}


const ModePill = ({ label, active, onPress }) => (
  <TouchableOpacity onPress={onPress}>
    <View
      style={[
        styles.modePill,
        active ? styles.modePillActive : styles.modePillInactive,
      ]}
    >
      <Text
        style={[
          styles.modePillText,
          active && { color: '#FFFFFF' },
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
    paddingTop: 40,
  },
  headerRow: {
    paddingHorizontal: 24,
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '500',
    textAlign: 'center',
    color: colors.textMain,
  },
  chatContainer: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  messagesContainer: {
    paddingBottom: 16,
  },
  messageBubble: {
    maxWidth: '80%',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageText: {
    fontSize: 14,
    color: colors.textMain,
  },
  bottomArea: {
    paddingHorizontal: 24,
    paddingBottom: 16,
  },
  modeRow: {
    flexDirection: 'row',
    marginBottom: 8,
    gap: 12,
  },
  modePill: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modePillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  modePillInactive: {
    backgroundColor: 'transparent',
  },
  modePillText: {
    fontSize: 14,
    color: colors.textMain,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  inputBox: {
    flex: 1,
    maxHeight: 120,
    borderRadius: 16,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 8,
    paddingRight: 32,
    position: 'relative',
  },
  input: {
    minHeight: 36,
    fontSize: 14,
    color: colors.textMain,
    textAlignVertical: 'top',
  },
  micIcon: {
    position: 'absolute',
    right: 8,
    bottom: 6,
    fontSize: 18,
    color: colors.textSubtle,
  },
  sendButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.primary,
  },
  sendText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default ShadowChatScreen;

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { colors } from "../theme/colors";
import { fonts } from "../theme/fonts";
import { api } from "../utils/api";

const INITIAL = [
  {
    id: "a1",
    role: "assistant",
    content: "Hi, I’m Shadow. I’m here to listen. 🌙 What’s on your mind?",
  },
];

export default function ShadowChatScreen({ initialMessages, onChatSaved }) {
  // Keep the conversation when you switch tabs and come back
  // The greeting always shows first, followed by the saved conversation
  const [messages, setMessages] = useState([...INITIAL, ...(initialMessages || [])]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  const sendMessage = async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg = { id: `u${Date.now()}`, role: "user", content: trimmed };
    const withUser = [...messages, userMsg];
    setMessages(withUser);
    setText("");
    setLoading(true);

    // The server already has the earlier messages, so only the new one is sent
    const res = await api("chat", { method: "POST", body: { message: trimmed } });
    setLoading(false);

    if (res.ok) {
      const updated = [...withUser, { id: `a${Date.now()}`, role: "assistant", content: res.data.reply }];
      setMessages(updated);
      onChatSaved?.(updated.filter((m) => m.id !== INITIAL[0].id));
    } else {
      // Shown here only; not saved, so it won't come back after a refresh
      setMessages([
        ...withUser,
        {
          id: `e${Date.now()}`,
          role: "assistant",
          content: "Sorry, I couldn't reach Shadow right now. Please try again in a moment.",
        },
      ]);
    }
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 60);
  };

  const renderItem = ({ item }) => {
    const isUser = item.role === "user";
    return (
      <View style={[styles.bubble, isUser ? styles.userBubble : styles.assistantBubble]}>
        <Text style={[styles.bubbleText, isUser ? styles.userText : styles.assistantText]}>
          {item.content}
        </Text>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <Text style={styles.title}>ShadowChat</Text>
      <Text style={styles.disclaimer}>
        Shadow is an AI companion, not a substitute for professional help. In a crisis, call
        Lifeline on 13 11 14 or 000 in an emergency.
      </Text>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
      />
      {loading && (
       <View style={styles.typingRow}>
          <Text style={styles.typingText}>Shadow is typing…</Text>
        </View>
      )}
      <View style={styles.inputRow}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Type a message…"
          placeholderTextColor={colors.textSubtle}
          style={styles.input}
          multiline
          onKeyPress={(e) => {
            // On a computer, Enter sends and Shift+Enter makes a new line
            if (Platform.OS === "web" && e.nativeEvent.key === "Enter" && !e.nativeEvent.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <TouchableOpacity
          style={[styles.sendBtn, loading && { opacity: 0.6 }]}
          onPress={sendMessage}
          disabled={loading}
        >
          <Text style={styles.sendText}>{loading ? "..." : "Send"}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, paddingTop: 55 },
  title: {
    fontFamily: fonts.title,
    fontSize: 28,
    color: colors.textMain,
    paddingHorizontal: 18,
    marginBottom: 8,
  },
  disclaimer: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textSubtle,
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  list: { paddingHorizontal: 18, paddingBottom: 12, gap: 10 },

  bubble: {
    maxWidth: "85%",
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  userBubble: { alignSelf: "flex-end", backgroundColor: colors.primary },
  assistantBubble: {
    alignSelf: "flex-start",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },

  bubbleText: { fontFamily: fonts.regular, fontSize: 14, lineHeight: 19 },
  userText: { color: "#fff" },
  assistantText: { color: colors.textMain },

  inputRow: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-end",
  },
  input: {
    fontFamily: fonts.regular,
    flex: 1,
    minHeight: 44,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: colors.textMain,
    fontSize: 16,
    backgroundColor: colors.background,
  },
  sendBtn: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  sendText: { fontFamily: fonts.bold, color: "#fff" },
  typingRow: {
  paddingHorizontal: 18,
  paddingBottom: 8,
},
typingText: {
  fontFamily: fonts.regular,
  color: colors.textSubtle,
  fontSize: 13,
  fontStyle: "italic",
},
});
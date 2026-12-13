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

const INITIAL = [
  {
    id: "a1",
    role: "assistant",
    content: "Hi, I’m Shadow. I’m here to listen. 🌙 What’s on your mind?",
  },
];

export default function ShadowChatScreen({ initialMessages, onChatSaved }) {
  // Keep the conversation when you switch tabs and come back
  const [messages, setMessages] = useState(
    initialMessages && initialMessages.length ? initialMessages : INITIAL
  );
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef(null);

  // Web (live site and `netlify dev`): same origin, so a relative path works.
  // Phone app: set EXPO_PUBLIC_API_BASE to your live site, e.g. https://shadowsphere.netlify.app
  // If the page was opened from Expo directly (port 8081), send chat to netlify dev on 8888.
  const API_BASE =
    process.env.EXPO_PUBLIC_API_BASE ??
    (Platform.OS === "web" && typeof window !== "undefined" && window.location.port === "8081"
      ? "http://localhost:8888"
      : "");
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));


  const sendMessage = async () => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg = {
      id: String(Date.now()),
      role: "user",
      content: trimmed,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    onChatSaved?.(nextMessages);
    setText("");
    setLoading(true);

    try {
      const payload = {
        messages: nextMessages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      };

      const res = await fetch(`${API_BASE}/.netlify/functions/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      await sleep(600);

      const data = await res.json();
      if (!res.ok) throw new Error(data?.details || data?.error || "Request failed");

      const assistantMsg = {
        id: String(Date.now() + 1),
        role: "assistant",
        content: data.reply,
      };

      setMessages((prev) => {
        const updated = [...prev, assistantMsg];
        onChatSaved?.(updated);
        return updated;
      });

      // scroll to bottom
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 60);
    } catch (e) {
      const errorMsg = {
        id: String(Date.now() + 1),
        role: "assistant",
        content: "Sorry, I couldn't reach Shadow right now. Please try again in a moment.",
      };
      setMessages((prev) => {
        const updated = [...prev, errorMsg];
        onChatSaved?.(updated);
        return updated;
    });

    } finally {
      setLoading(false);
    }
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
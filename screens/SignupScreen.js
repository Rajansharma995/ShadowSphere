import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { notify } from "../utils/notify";
import { colors } from "../theme/colors";
import { fonts } from "../theme/fonts";

export default function SignupScreen({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!email.trim() || !password.trim()) {
      notify("Missing info", "Please enter at least email and password.");
      return;
    }

    if (busy) return;
    setBusy(true);
    const res = await onSignup({ name, email, password });
    setBusy(false);
    if (!res?.ok) {
      notify("Signup failed", res?.message || "Something went wrong.");
      return;
    }

  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your account ✨</Text>
      <Text style={styles.sub}>Your check-ins and chats are saved to your account.</Text>

      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Full name (optional)"
        placeholderTextColor={colors.textSubtle}
        style={styles.input}
      />

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        placeholderTextColor={colors.textSubtle}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Password (at least 8 characters)"
        placeholderTextColor={colors.textSubtle}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={[styles.primaryBtn, busy && { opacity: 0.6 }]} onPress={submit} disabled={busy}>
        <Text style={styles.primaryText}>{busy ? "Please wait…" : "Sign up"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onSwitchToLogin} style={styles.linkBtn}>
        <Text style={styles.linkText}>Already registered? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: "center", paddingHorizontal: 24, paddingBottom: 40 },
  title: { fontFamily: fonts.title, fontSize: 28, color: colors.textMain, marginBottom: 6 },
  sub: { fontFamily: fonts.regular, fontSize: 14, color: colors.textSubtle, marginBottom: 18 },
  input: {
    fontFamily: fonts.regular,
    width: "100%",
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: colors.textMain,
    fontSize: 16,
    marginBottom: 12,
  },
  primaryBtn: { width: "100%", backgroundColor: colors.primary, paddingVertical: 14, borderRadius: 14, marginTop: 6 },
  primaryText: { fontFamily: fonts.bold, color: "#fff", textAlign: "center", fontSize: 15 },
  linkBtn: { marginTop: 14 },
  linkText: { fontFamily: fonts.medium, fontSize: 14, color: colors.primary, textAlign: "center", textDecorationLine: "underline" },
});

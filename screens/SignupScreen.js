import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { notify } from "../utils/notify";
import { colors } from "../theme/colors";
import { fonts } from "../theme/fonts";

export default function SignupScreen({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async () => {
    if (!email.trim() || !password.trim()) {
      notify("Missing info", "Please enter at least email and password.");
      return;
    }

    const res = await onSignup({ name, email, password });
    if (!res?.ok) {
      notify("Signup failed", res?.message || "Something went wrong.");
      return;
    }

    notify("Success ✅", "You are registered! Now login with your email.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your account ✨</Text>
      <Text style={styles.sub}>Register once, then you can login anytime.</Text>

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
        placeholder="Password"
        placeholderTextColor={colors.textSubtle}
        secureTextEntry
        style={styles.input}
      />

      <TouchableOpacity style={styles.primaryBtn} onPress={submit}>
        <Text style={styles.primaryText}>Sign up</Text>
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

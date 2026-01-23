// screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function LoginScreen({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const handlePress = () => {
    // ✅ must call onLogin(email, name)
    onLogin(email, name);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome 🌙</Text>
      <Text style={styles.subtitle}>Log in to ShadowSphere</Text>

      <TextInput
        style={styles.input}
        placeholder="Name (optional)"
        placeholderTextColor={colors.textSubtle}
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email address"
        placeholderTextColor={colors.textSubtle}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.buttonText}>Log in</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onSwitchToSignup}>
        <Text style={styles.link}>Create a new account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: 24 },
  title: { fontSize: 24, fontWeight: '600', color: colors.textMain, marginBottom: 8 },
  subtitle: { fontSize: 14, color: colors.textSubtle, marginBottom: 24 },
  input: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 12,
    padding: 14, marginBottom: 12, color: colors.textMain, backgroundColor: colors.card,
  },
  button: { backgroundColor: colors.primary, padding: 14, borderRadius: 12, alignItems: 'center', marginTop: 6 },
  buttonText: { color: '#fff', fontWeight: '600' },
  link: { color: colors.primary, textAlign: 'center', marginTop: 14 },
});

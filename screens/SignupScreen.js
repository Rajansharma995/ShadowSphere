// screens/SignupScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';

export default function SignupScreen({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handlePress = () => {
    // ✅ must call onSignup(email, name)
    onSignup(email, name);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account ✨</Text>
      <Text style={styles.subtitle}>Start your ShadowSphere journey</Text>

      <TextInput
        style={styles.input}
        placeholder="Full name"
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
        <Text style={styles.buttonText}>Sign up</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onSwitchToLogin}>
        <Text style={styles.link}>Already have an account? Log in</Text>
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

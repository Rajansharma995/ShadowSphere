// screens/SignupScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { colors } from '../theme/colors';

const SignupScreen = ({ onSignup, onSwitchToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handlePressSignup = () => {
    if (!email.trim()) {
      return;
    }
    if (onSignup) {
      onSignup(email, name);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create your space</Text>
      <Text style={styles.subtitle}>
        Sign up to save your moods and reflections in ShadowSphere.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Alex"
          placeholderTextColor={colors.textSubtle}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="you@example.com"
          placeholderTextColor={colors.textSubtle}
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handlePressSignup}>
          <Text style={styles.primaryButtonText}>Sign up</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={onSwitchToLogin}>
        <Text style={styles.switchText}>
          Already have an account? <Text style={styles.switchLink}>Log in</Text>
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: 80,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.textMain,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSubtle,
    marginTop: 4,
    marginBottom: 24,
  },
  card: {
    borderRadius: 20,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    marginBottom: 16,
  },
  label: {
    fontSize: 12,
    color: colors.textSubtle,
    marginTop: 8,
  },
  input: {
    marginTop: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: colors.textMain,
  },
  primaryButton: {
    marginTop: 16,
    borderRadius: 999,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '500',
  },
  switchText: {
    fontSize: 13,
    color: colors.textSubtle,
    textAlign: 'center',
  },
  switchLink: {
    color: colors.primary,
    fontWeight: '500',
  },
});

export default SignupScreen;

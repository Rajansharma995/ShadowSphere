// App.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from './screens/HomeScreen';
import ShadowChatScreen from './screens/ShadowChatScreen';
import MoodLogScreen from './screens/MoodLogScreen';
import InsightsScreen from './screens/InsightsScreen';
import ToolsScreen from './screens/ToolsScreen';
import ProfileScreen from './screens/ProfileScreen';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';

import { colors } from './theme/colors';

function App() {
  // Auth state
  const [registeredUser, setRegisteredUser] = useState(null); // { name, email }
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [user, setUser] = useState(null); // { name, email }

  // Tabs
  const [activeTab, setActiveTab] = useState('Home');

  // Shared app data
  const [lastMood, setLastMood] = useState(null);
  const [reflectionCount, setReflectionCount] = useState(0);
  const [lastTool, setLastTool] = useState(null);

  const [moodHistory, setMoodHistory] = useState([]); // { id, mood, note, timestamp }[]
  const [chatHistory, setChatHistory] = useState([]); // { id, role, content, timestamp }[]

  // Called from MoodLogScreen
  const handleMoodSaved = (mood, note) => {
    setLastMood(mood);
    setReflectionCount((prev) => prev + 1);

    setMoodHistory((prev) => {
      const newEntry = {
        id: Date.now(),
        mood,
        note: note || '',
        timestamp: Date.now(),
      };
      const updated = [...prev, newEntry];
      return updated.slice(-7); // keep last 7 entries
    });
  };

  // Called from ToolsScreen
  const handleToolSelect = (toolName) => {
    setLastTool(toolName);
  };

  // Called from ShadowChatScreen
  const handleChatSaved = (messages) => {
    const safe = Array.isArray(messages) ? messages : [];
    setChatHistory(
      safe.map((m) => ({
        id: m.id || Date.now() + Math.random(),
        role: m.role,
        content: m.content,
        timestamp: Date.now(),
      }))
    );
  };

  //  Auth handlers
  const handleLogin = (email, name) => {
    const safeEmail = (email || '').trim().toLowerCase();

  // Not registered
    if (!registeredUser) {
      alert('No account found. Please sign up first.');
      return;
    }

  //  Email does not match registered user
    if (registeredUser.email !== safeEmail) {
      alert('Email not recognised. Please sign up.');
      return;
    }

  // Login success
    setUser(registeredUser);
    setIsAuthenticated(true);
    setActiveTab('Home');
  };


  const handleSignup = (email, name) => {
    const safeEmail = (email || '').trim().toLowerCase();
    const safeName =
     name && name.trim().length > 0 ? name.trim() : 'Shadow Explorer';

    if (!safeEmail) return;

    const newUser = { email: safeEmail, name: safeName };

    setRegisteredUser(newUser);   // save registered user
    setUser(newUser);             // log them in immediately
    setIsAuthenticated(true);
    setActiveTab('Home');
  };


  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setActiveTab('Home');
    setAuthMode('login');
  };

  //  Decide which screen to show
  const renderScreen = () => {
    //  If not logged in: show Login/Signup
    if (!isAuthenticated) {
      if (authMode === 'login') {
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSwitchToSignup={() => setAuthMode('signup')}
          />
        );
      }

      return (
        <SignupScreen
          onSignup={handleSignup}
          onSwitchToLogin={() => setAuthMode('login')}
        />
      );
    }

    //  Logged in: show app screens
    switch (activeTab) {
      case 'Home':
        return <HomeScreen onNavigate={setActiveTab} lastMood={lastMood} />;

      case 'ShadowChat':
        return <ShadowChatScreen onChatSaved={handleChatSaved} />;

      case 'MoodLog':
        return <MoodLogScreen onMoodSaved={handleMoodSaved} />;

      case 'Insights':
        return (
          <InsightsScreen
            lastMood={lastMood}
            reflectionCount={reflectionCount}
            lastTool={lastTool}
            moodHistory={moodHistory}
            chatHistory={chatHistory}
          />
        );

      case 'Tools':
        return <ToolsScreen onToolSelect={handleToolSelect} />;

      case 'Profile':
        return (
          <ProfileScreen
            user={user}
            lastMood={lastMood}
            reflectionCount={reflectionCount}
            lastTool={lastTool}
            onLogout={handleLogout}
          />
        );

      default:
        return <HomeScreen onNavigate={setActiveTab} lastMood={lastMood} />;
    }
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.screenContainer}>{renderScreen()}</View>

      {/* Tab bar appears only AFTER login */}
      {isAuthenticated && (
        <View style={styles.tabBar}>
          <TabButton
            label="Home"
            icon="home-outline"
            active={activeTab === 'Home'}
            onPress={() => setActiveTab('Home')}
          />
          <TabButton
            label="ShadowChat"
            icon="chatbubble-ellipses-outline"
            active={activeTab === 'ShadowChat'}
            onPress={() => setActiveTab('ShadowChat')}
          />
          <TabButton
            label="Mood Log"
            icon="happy-outline"
            active={activeTab === 'MoodLog'}
            onPress={() => setActiveTab('MoodLog')}
          />
          <TabButton
            label="Insights"
            icon="stats-chart-outline"
            active={activeTab === 'Insights'}
            onPress={() => setActiveTab('Insights')}
          />
          <TabButton
            label="Tools"
            icon="leaf-outline"
            active={activeTab === 'Tools'}
            onPress={() => setActiveTab('Tools')}
          />
          <TabButton
            label="Profile"
            icon="person-circle-outline"
            active={activeTab === 'Profile'}
            onPress={() => setActiveTab('Profile')}
          />
        </View>
      )}
    </View>
  );
}

function TabButton({ label, icon, active, onPress }) {
  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress}>
      <Ionicons
        name={icon}
        size={20}
        color={active ? colors.primary : colors.navInactive}
      />
      <Text
        style={[
          styles.tabLabel,
          active && { color: colors.primary, fontWeight: '600' },
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenContainer: {
    flex: 1,
  },
  tabBar: {
    height: 70,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  tabLabel: {
    fontSize: 11,
    color: colors.navInactive,
  },
});

export default App;

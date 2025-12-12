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
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'
  const [user, setUser] = useState(null); // { name, email }

  // Tabs
  const [activeTab, setActiveTab] = useState('Home');

  // Shared app data
  const [lastMood, setLastMood] = useState(null);
  const [reflectionCount, setReflectionCount] = useState(0);
  const [lastTool, setLastTool] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]); // { id, mood, note, timestamp }[]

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
      return updated.slice(-7); // keep last 7 reflections
    });
  };

  // Called from ToolsScreen
  const handleToolSelect = (toolName) => {
    setLastTool(toolName);
  };

  // Auth handlers
  const handleLogin = (email, name) => {
    const safeName = name && name.trim().length > 0 ? name.trim() : 'Shadow Explorer';
    setUser({ email: email.trim(), name: safeName });
    setIsAuthenticated(true);
    setActiveTab('Home');
  };

  const handleSignup = (email, name) => {
    const safeName = name && name.trim().length > 0 ? name.trim() : 'Shadow Explorer';
    setUser({ email: email.trim(), name: safeName });
    setIsAuthenticated(true);
    setActiveTab('Home');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setActiveTab('Home');
    setAuthMode('login');
  };

  const renderScreen = () => {
    // If not logged in, show auth screens instead of tabs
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

    // Main app screens (only when logged in)
    switch (activeTab) {
      case 'Home':
        return (
          <HomeScreen
            onNavigate={setActiveTab}
            lastMood={lastMood}
          />
        );
      case 'ShadowChat':
        return <ShadowChatScreen />;
      case 'MoodLog':
        return <MoodLogScreen onMoodSaved={handleMoodSaved} />;
      case 'Insights':
        return (
          <InsightsScreen
            lastMood={lastMood}
            reflectionCount={reflectionCount}
            lastTool={lastTool}
            moodHistory={moodHistory}
          />
        );
      case 'Tools':
        return <ToolsScreen onToolSelect={handleToolSelect} />;
      case 'Profile':
        return (
          <ProfileScreen
            lastMood={lastMood}
            reflectionCount={reflectionCount}
            lastTool={lastTool}
            user={user}
            onLogout={handleLogout}
          />
        );
      default:
        return (
          <HomeScreen
            onNavigate={setActiveTab}
            lastMood={lastMood}
          />
        );
    }
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.screenContainer}>{renderScreen()}</View>

      {/* Show tab bar ONLY when logged in */}
      {isAuthenticated && (
        <View className="tabBar" style={styles.tabBar}>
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

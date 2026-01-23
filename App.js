import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import HomeScreen from './screens/HomeScreen';
import ShadowChatScreen from './screens/ShadowChatScreen';
import MoodLogScreen from './screens/MoodLogScreen';
import InsightsScreen from './screens/InsightsScreen';
import ToolsScreen from './screens/ToolsScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import { colors } from './theme/colors';


const STORAGE_KEY = '@shadowsphere_state_v1';

export default function App() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState(null);
  
  // Tabs
  const [activeTab, setActiveTab] = useState('Home');

  // Shared app data
  const [lastMood, setLastMood] = useState(null);
  const [reflectionCount, setReflectionCount] = useState(0);
  const [lastTool, setLastTool] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  // ----------------------------
  // 1) LOAD saved state on start
  // ----------------------------
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (!raw) return;
        const saved = JSON.parse(raw);

        setIsAuthenticated(!!saved.isAuthenticated);
        setAuthMode(saved.authMode || 'login');
        setUser(saved.user || null);
        setActiveTab('Home'); // always start at Home

        setLastMood(saved.lastMood ?? null);
        setReflectionCount(saved.reflectionCount ?? 0);
        setLastTool(saved.lastTool ?? null);
        setMoodHistory(Array.isArray(saved.moodHistory) ? saved.moodHistory : []);
        setChatHistory(Array.isArray(saved.chatHistory) ? saved.chatHistory : []);
      } catch (e) {
        // if anything fails, just start fresh
        console.log('Load state error:', e?.message);
      }
    })();
  }, []);

  // ----------------------------------
  // 2) SAVE state whenever it changes
  // ----------------------------------
  useEffect(() => {
    (async () => {
      try {
        const payload = {
          isAuthenticated,
          authMode,
          user,
          lastMood,
          reflectionCount,
          lastTool,
          moodHistory,
          chatHistory,
        };
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {
        console.log('Save state error:', e?.message);
      }
    })();
  }, [
    isAuthenticated,
    authMode,
    user,
    lastMood,
    reflectionCount,
    lastTool,
    moodHistory,
    chatHistory,
  ]);

   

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
      return updated.slice(-14); // keep last 14 (more realistic)
    });
  };

  // Called from ToolsScreen
  const handleToolSelect = (toolName) => {
    setLastTool(toolName);
  };

  // Called from ShadowChatScreen
  const handleChatSaved = (messages) => {
    const cleaned = (Array.isArray(messages) ? messages : []).map((m) => ({
      id: m.id || Date.now(),
      role: m.role,
      content: m.content,
      timestamp: m.timestamp || Date.now(),
    }));
    setChatHistory(cleaned.slice(-30)); // keep last 30 messages
  };

  // Auth handlers
  const handleSignup = (email, name) => {
    const safeName = name?.trim()?.length ? name.trim() : 'Shadow Explorer';
    setUser({ email: email.trim(), name: safeName });
    setIsAuthenticated(true);
    setActiveTab('Home');
  };

  const handleLogin = (email, name) => {
    // If you want "no registration, no login", we do a simple rule:
    // Must have user saved already, and email must match.
    if (!user?.email) return; // no registered user exists

    const inputEmail = email.trim().toLowerCase();
    const savedEmail = user.email.trim().toLowerCase();

    if (inputEmail !== savedEmail) return; // wrong email

    // name optional
    const safeName = user.name || (name?.trim()?.length ? name.trim() : 'Shadow Explorer');
    setUser((prev) => ({ ...(prev || {}), name: safeName, email: user.email }));
    setIsAuthenticated(true);
    setActiveTab('Home');
  };

  const handleLogout = async () => {
    setIsAuthenticated(false);
    setActiveTab('Home');
    setAuthMode('login');
    // keep user saved so they can log back in
  };

  const renderScreen = () => {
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
            lastMood={lastMood}
            reflectionCount={reflectionCount}
            lastTool={lastTool}
            user={user}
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

      {isAuthenticated && (
        <View style={styles.tabBar}>
          <TabButton label="Home" icon="home-outline" active={activeTab === 'Home'} onPress={() => setActiveTab('Home')} />
          <TabButton label="Chat" icon="chatbubble-ellipses-outline" active={activeTab === 'ShadowChat'} onPress={() => setActiveTab('ShadowChat')} />
          <TabButton label="Mood" icon="happy-outline" active={activeTab === 'MoodLog'} onPress={() => setActiveTab('MoodLog')} />
          <TabButton label="Insights" icon="stats-chart-outline" active={activeTab === 'Insights'} onPress={() => setActiveTab('Insights')} />
          <TabButton label="Tools" icon="leaf-outline" active={activeTab === 'Tools'} onPress={() => setActiveTab('Tools')} />
          <TabButton label="Profile" icon="person-circle-outline" active={activeTab === 'Profile'} onPress={() => setActiveTab('Profile')} />
        </View>
      )}
    </View>
  );
}

function TabButton({ label, icon, active, onPress }) {
  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress}>
      <Ionicons name={icon} size={20} color={active ? colors.primary : colors.navInactive} />
      <Text style={[styles.tabLabel, active && { color: colors.primary, fontWeight: '600' }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  appContainer: { flex: 1, backgroundColor: colors.background },
  screenContainer: { flex: 1 },
  tabBar: {
    height: 70,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabButton: { flex: 1, alignItems: 'center', gap: 2 },
  tabLabel: { fontSize: 11, color: colors.navInactive },
});

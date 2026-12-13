import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFonts, Fraunces_600SemiBold } from "@expo-google-fonts/fraunces";
import {
  Figtree_400Regular,
  Figtree_500Medium,
  Figtree_600SemiBold,
  Figtree_700Bold,
} from "@expo-google-fonts/figtree";

import HomeScreen from "./screens/HomeScreen";
import ShadowChatScreen from "./screens/ShadowChatScreen";
import MoodLogScreen from "./screens/MoodLogScreen";
import InsightsScreen from "./screens/InsightsScreen";
import ToolsScreen from "./screens/ToolsScreen";
import ProfileScreen from "./screens/ProfileScreen";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import { colors } from "./theme/colors";
import { fonts } from "./theme/fonts";
import { api, saveToken, loadToken, clearToken } from "./utils/api";

// Turn a mood row from the database into what the screens use
const toMoodEntry = (row) => ({
  id: row.id,
  mood: row.mood,
  note: row.note || "",
  timestamp: new Date(row.created_at).getTime(),
});

export default function App() {
  const [fontsLoaded] = useFonts({
    Fraunces_600SemiBold,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
  });

  // Auth state
  const [checkingLogin, setCheckingLogin] = useState(true); // true while we check a saved login
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // 'login' | 'signup'
  const [user, setUser] = useState(null); // { id, name, email }

  // Tabs
  const [activeTab, setActiveTab] = useState("Home");

  // Data from the database
  const [moodHistory, setMoodHistory] = useState([]);
  const [reflectionCount, setReflectionCount] = useState(0);
  const [lastTool, setLastTool] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const lastMood = moodHistory.length ? moodHistory[moodHistory.length - 1].mood : null;

  const clearData = () => {
    setMoodHistory([]);
    setReflectionCount(0);
    setLastTool(null);
    setChatHistory([]);
  };

  // Load everything for the logged-in user. Returns false if the login is no longer valid.
  const loadData = async () => {
    const res = await api("data");
    if (!res.ok) return false;
    const d = res.data;
    setUser(d.user);
    setMoodHistory((d.moods || []).map(toMoodEntry));
    setReflectionCount(d.moodCount || 0);
    setLastTool(d.lastTool || null);
    setChatHistory(
      (d.chat || []).map((m) => ({ id: String(m.id), role: m.role, content: m.content }))
    );
    return true;
  };

  // On start: if a login is saved, stay logged in after a refresh
  useEffect(() => {
    (async () => {
      const token = await loadToken();
      if (token) {
        const ok = await loadData();
        if (ok) setIsAuthenticated(true);
        else await clearToken();
      }
      setCheckingLogin(false);
    })();
  }, []);

  const startSession = async (token) => {
    await saveToken(token);
    await loadData();
    setIsAuthenticated(true);
    setActiveTab("Home");
  };

  const handleSignup = async ({ name, email, password }) => {
    const res = await api("signup", { method: "POST", body: { name, email, password } });
    if (!res.ok) return { ok: false, message: res.data.error || "Something went wrong." };
    await startSession(res.data.token);
    return { ok: true };
  };

  const handleLogin = async ({ email, password }) => {
    const res = await api("login", { method: "POST", body: { email, password } });
    if (!res.ok) return { ok: false, message: res.data.error || "Something went wrong." };
    await startSession(res.data.token);
    return { ok: true };
  };

  const handleLogout = async () => {
    await clearToken();
    clearData();
    setUser(null);
    setIsAuthenticated(false);
    setAuthMode("login");
    setActiveTab("Home");
  };

  const handleMoodSaved = async (mood, note) => {
    const res = await api("moods", { method: "POST", body: { mood, note } });
    if (!res.ok) return { ok: false, message: res.data.error || "Could not save." };
    setMoodHistory((prev) => [...prev, toMoodEntry(res.data.mood)].slice(-30));
    setReflectionCount((prev) => prev + 1);
    return { ok: true };
  };

  const handleToolSelect = (toolName) => {
    setLastTool(toolName);
    api("tools", { method: "POST", body: { tool: toolName } }); // saved in the background
  };

  // Chat screen keeps this up to date so the conversation survives switching tabs
  const handleChatSaved = (messages) => setChatHistory(messages || []);

  const renderScreen = () => {
    if (!isAuthenticated) {
      if (authMode === "login") {
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSwitchToSignup={() => setAuthMode("signup")}
          />
        );
      }
      return (
        <SignupScreen
          onSignup={handleSignup}
          onSwitchToLogin={() => setAuthMode("login")}
        />
      );
    }

    // MAIN APP
    switch (activeTab) {
      case "Home":
        return <HomeScreen onNavigate={setActiveTab} lastMood={lastMood} />;
      case "ShadowChat":
        return <ShadowChatScreen initialMessages={chatHistory} onChatSaved={handleChatSaved} />;
      case "MoodLog":
        return <MoodLogScreen onMoodSaved={handleMoodSaved} />;
      case "Insights":
        return (
          <InsightsScreen
            lastMood={lastMood}
            reflectionCount={reflectionCount}
            lastTool={lastTool}
            moodHistory={moodHistory}
            chatHistory={chatHistory}
          />
        );
      case "Tools":
        return <ToolsScreen onToolSelect={handleToolSelect} />;
      case "Profile":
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

  // Wait for the fonts so text doesn't flash in the default font
  if (!fontsLoaded || checkingLogin) {
    return <View style={styles.appContainer} />;
  }

  return (
    <View style={styles.appContainer}>
      <View style={styles.frame}>
      <View style={styles.screenContainer}>{renderScreen()}</View>
      {isAuthenticated && (
        <View style={styles.tabBar}>
          <TabButton label="Home" icon="home-outline" active={activeTab === "Home"} onPress={() => setActiveTab("Home")} />
          <TabButton label="Chat" icon="chatbubble-ellipses-outline" active={activeTab === "ShadowChat"} onPress={() => setActiveTab("ShadowChat")} />
          <TabButton label="Mood" icon="happy-outline" active={activeTab === "MoodLog"} onPress={() => setActiveTab("MoodLog")} />
          <TabButton label="Insights" icon="stats-chart-outline" active={activeTab === "Insights"} onPress={() => setActiveTab("Insights")} />
          <TabButton label="Tools" icon="leaf-outline" active={activeTab === "Tools"} onPress={() => setActiveTab("Tools")} />
          <TabButton label="Profile" icon="person-circle-outline" active={activeTab === "Profile"} onPress={() => setActiveTab("Profile")} />
        </View>
      )}
      </View>
    </View>
  );
}

function TabButton({ label, icon, active, onPress }) {
  return (
    <TouchableOpacity style={styles.tabButton} onPress={onPress}>
      <Ionicons name={icon} size={20} color={active ? colors.primary : colors.navInactive} />
      <Text numberOfLines={1} style={[styles.tabLabel, active && { color: colors.primary, fontFamily: fonts.semibold }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  // On a wide screen, show the app as a phone-width column in the middle
  appContainer: { flex: 1, backgroundColor: "#EAE4D9", alignItems: "center" },
  frame: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    backgroundColor: colors.background,
    overflow: "hidden",
  },
  screenContainer: { flex: 1 },
  tabBar: {
    height: 70,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.card,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabButton: { flex: 1, alignItems: "center", gap: 2 },
  tabLabel: { fontFamily: fonts.regular, fontSize: 11, color: colors.navInactive },
});

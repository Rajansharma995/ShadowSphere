import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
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

const STORAGE_KEYS = {
  USERS: "shadowsphere_users", // registered users list
};

export default function App() {
  const [fontsLoaded] = useFonts({
    Fraunces_600SemiBold,
    Figtree_400Regular,
    Figtree_500Medium,
    Figtree_600SemiBold,
    Figtree_700Bold,
  });

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // 'login' | 'signup'
  const [user, setUser] = useState(null); // { name, email }

  // Registered users (local)
  const [registeredUsers, setRegisteredUsers] = useState([]); // [{email,name,password,createdAt}]

  // Tabs
  const [activeTab, setActiveTab] = useState("Home");

  // Shared app data
  const [lastMood, setLastMood] = useState(null);
  const [reflectionCount, setReflectionCount] = useState(0);
  const [lastTool, setLastTool] = useState(null);
  const [moodHistory, setMoodHistory] = useState([]);
  const [chatHistory, setChatHistory] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
        const users = usersJson ? JSON.parse(usersJson) : [];
        setRegisteredUsers(Array.isArray(users) ? users : []);
      } catch (e) {
        setRegisteredUsers([]);
      }
      setIsAuthenticated(false);
      setUser(null);
      setAuthMode("login");
      setActiveTab("Home");
    })();
  }, []);

  const handleMoodSaved = (mood, note) => {
    setLastMood(mood);
    setReflectionCount((prev) => prev + 1);
    setMoodHistory((prev) => {
      const newEntry = {
        id: Date.now(),
        mood,
        note: note || "",
        timestamp: Date.now(),
      };
      return [...prev, newEntry].slice(-7);
    });
  };

  const handleToolSelect = (toolName) => setLastTool(toolName);

  // Chat
  const handleChatSaved = (messages) => {
    setChatHistory(
      (messages || []).map((m) => ({
        id: m.id || Date.now(),
        role: m.role,
        content: m.content,
        timestamp: Date.now(),
      }))
    );
  };

  const handleSignup = async ({ name, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim() || "Shadow Explorer";

    const alreadyExists = registeredUsers.some(
      (u) => u.email.toLowerCase() === cleanEmail
    );

    if (alreadyExists) {
      return { ok: false, message: "This email is already registered. Please login." };
    }

    const newUser = {
      email: cleanEmail,
      name: cleanName,
      password: password, // (simple local prototype)
      createdAt: Date.now(),
    };

    const updated = [...registeredUsers, newUser];
    setRegisteredUsers(updated);
    await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updated));
    setAuthMode("login");
    setIsAuthenticated(false);
    setUser(null);

    return { ok: true };
  };
  const handleLogin = async ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();

    const found = registeredUsers.find(
      (u) => u.email.toLowerCase() === cleanEmail
    );
    if (!found) {
      return { ok: false, message: "Email not verified. Please sign up first." };
    }
    if (found.password !== password) {
      return { ok: false, message: "Incorrect password. Please try again." };
    }

    setUser({ email: found.email, name: found.name });
    setIsAuthenticated(true);
    setActiveTab("Home");
    return { ok: true };
  };

  const handleLogout = () => {
    // Clear this session's data so the next person doesn't see it
    setLastMood(null);
    setReflectionCount(0);
    setLastTool(null);
    setMoodHistory([]);
    setChatHistory([]);
    setIsAuthenticated(false);
    setUser(null);
    setAuthMode("login");
    setActiveTab("Home");
  };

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
  if (!fontsLoaded) {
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

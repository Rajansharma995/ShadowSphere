// navigation/BottomTabs.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import ShadowChatScreen from '../screens/ShadowChatScreen';
import MoodLogScreen from '../screens/MoodLogScreen';
import InsightsScreen from '../screens/InsightsScreen';
import ToolsScreen from '../screens/ToolsScreen';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator();

const Label = ({ focused, children }) => (
  <Text
    style={{
      fontSize: 12,
      marginTop: 4,
      color: focused ? colors.primary : colors.navInactive,
    }}
  >
    {children}
  </Text>
);

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: 70,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          backgroundColor: colors.card,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: ({ focused }) => <Label focused={focused}>Home</Label>,
        }}
      />
      <Tab.Screen
        name="ShadowChat"
        component={ShadowChatScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Label focused={focused}>ShadowChat</Label>
          ),
        }}
      />
      <Tab.Screen
        name="MoodLog"
        component={MoodLogScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Label focused={focused}>Mood Log</Label>
          ),
        }}
      />
      <Tab.Screen
        name="Insights"
        component={InsightsScreen}
        options={{
          tabBarLabel: ({ focused }) => (
            <Label focused={focused}>Insights</Label>
          ),
        }}
      />
      <Tab.Screen
        name="Tools"
        component={ToolsScreen}
        options={{
          tabBarLabel: ({ focused }) => <Label focused={focused}>Tools</Label>,
        }}
      />
    </Tab.Navigator>
  );
}

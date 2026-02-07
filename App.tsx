import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text, View, StyleSheet } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import HazardMapScreen from './src/screens/HazardMapScreen';
import ChatbotScreen from './src/screens/ChatbotScreen';
import SimulationScreen from './src/screens/SimulationScreen';
import AlertsScreen from './src/screens/AlertsScreen';
import { colors } from './src/theme/colors';

const Tab = createBottomTabNavigator();

function TabIcon({ icon }: { icon: string }) {
  return <Text style={tabStyles.icon}>{icon}</Text>;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: colors.accent.primary,
            background: colors.background.primary,
            card: colors.background.secondary,
            text: colors.text.primary,
            border: colors.border.subtle,
            notification: colors.alert.danger,
          },
        }}
      >
        <Tab.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: colors.background.secondary, borderBottomColor: colors.border.subtle },
            headerTintColor: colors.text.primary,
            tabBarStyle: { backgroundColor: colors.background.secondary, borderTopColor: colors.border.subtle },
            tabBarActiveTintColor: colors.accent.secondary,
            tabBarInactiveTintColor: colors.text.muted,
          }}
        >
          <Tab.Screen
            name="Home"
            component={HomeScreen}
            options={{
              title: 'PREDATOR',
              tabBarIcon: () => <TabIcon icon="🏠" />,
            }}
          />
          <Tab.Screen
            name="Map"
            component={HazardMapScreen}
            options={{
              title: 'Hazard Map',
              tabBarIcon: () => <TabIcon icon="🗺️" />,
            }}
          />
          <Tab.Screen
            name="Chatbot"
            component={ChatbotScreen}
            options={{
              title: 'AI Guide',
              tabBarIcon: () => <TabIcon icon="🤖" />,
            }}
          />
          <Tab.Screen
            name="Simulation"
            component={SimulationScreen}
            options={{
              title: 'Simulation',
              tabBarIcon: () => <TabIcon icon="🎮" />,
            }}
          />
          <Tab.Screen
            name="Alerts"
            component={AlertsScreen}
            options={{
              title: 'Alerts',
              tabBarIcon: () => <TabIcon icon="🔔" />,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const tabStyles = StyleSheet.create({
  icon: { fontSize: 20 },
});

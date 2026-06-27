import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Habit Tracker',
          tabBarIcon: ({ color }) => <Ionicons name="document" size={28} color={color} />,
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Task Scheduler',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="clock.badge.checkmark.fill" color={color} />,
        }}
      />
    </Tabs>
  );
}

import React from "react";
import { Tabs } from "expo-router";
import { BlurView } from "expo-blur";
import { StyleSheet, View, Text } from "react-native";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { Colors } from "@/constants/theme";
import { IconSymbol } from "@/components/ui/icon-symbol";
import NotificationPanel from "@/components/notification/NotificationPanel";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  /** Custom Header Left Component */
  const HeaderLeft = () => (
    <View style={styles.headerLeft}>
      <Text style={styles.greeting}>Hello,</Text>
      <Text style={styles.userName}>John</Text>
    </View>
  );

  /** Screen options for all tabs */
  const screenOptions = {
    headerShown: true,
    headerTitle: "",
    headerTitleAlign: "left",
    headerBackground: () => (
      <View style={{ flex: 1, backgroundColor: "rgba(107, 134, 255, 0.7)" }}>
        <BlurView intensity={50} tint="light" style={StyleSheet.absoluteFill} />
      </View>
    ),
    headerStyle: {
      backgroundColor: "rgba(8, 95, 245, 0.85)",
      elevation: 5,
      shadowOpacity: 0.2,
      shadowOffset: { width: 0, height: 5 },
      shadowRadius: 10,
    },
    headerLeft: HeaderLeft,
    headerRight: () => (
      <NotificationPanel
        notifications={["Task 1 done", "Meeting at 5 PM", "New message received"]}
      />
    ),
    tabBarStyle: {
      position: "absolute",
      left: 20,
      right: 20,
      height: 70,
      borderTopWidth: 0,
      elevation: 10,
      backgroundColor: "#649af8ff",
    },
    tabBarBackground: () => (
      <BlurView intensity={50} tint="light" style={StyleSheet.absoluteFill} />
    ),
    tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
    tabBarInactiveTintColor: "#29292bff",
  };

  return (
    <Tabs screenOptions={() => screenOptions}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="house.fill" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="magnifyingglass" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tasks",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="checkmark.circle.fill" size={26} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <IconSymbol name="person.fill" size={26} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

/** Styles */
const styles = StyleSheet.create({
  headerLeft: {
    marginLeft: 15,
  },
  greeting: {
    color: "#fff",
    fontSize: 14,
  },
  userName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});

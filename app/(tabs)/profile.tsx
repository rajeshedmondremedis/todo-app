import React, { useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import ProfileCard from "../../components/profile/ProfileCard";
import StatsRow from "../../components/profile/StatsRow";
import SettingsList from "../../components/profile/SettingsList";

const statsData = [
  { label: "Tasks", value: "12" },
  { label: "Completed", value: "8" },
  { label: "Pending", value: "4" },
];

const settingsData = ["Edit Profile", "Notifications", "Privacy", "Logout"];

export default function Profile() {
  const [activeSetting, setActiveSetting] = useState<string | null>(null);

  const handleSettingPress = (item: string) => {
    setActiveSetting(activeSetting === item ? null : item);
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Manage your account</Text>

      <ProfileCard
        name="John Doe"
        email="john.doe@gmail.com"
        avatar="https://i.pravatar.cc/150?img=12"
      />

      <StatsRow stats={statsData} />

      <SettingsList
        settings={settingsData}
        activeSetting={activeSetting}
        onPress={handleSettingPress}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1120",
    paddingTop: 50,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#FFFFFF",
  },
  subtitle: {
    color: "#A0A6B6",
    fontSize: 16,
    marginBottom: 30,
  },
});

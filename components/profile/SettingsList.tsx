import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function SettingsList({
  settings,
  activeSetting,
  onPress,
}: {
  settings: string[];
  activeSetting: string | null;
  onPress: (item: string) => void;
}) {
  return (
    <View style={styles.listContainer}>
      {settings.map((item, index) => (
        <View key={item}>
          <TouchableOpacity
            style={[
              styles.listItem,
              index === 0 && { borderTopLeftRadius: 16, borderTopRightRadius: 16 },
              index === settings.length - 1 && { borderBottomLeftRadius: 16, borderBottomRightRadius: 16 },
            ]}
            onPress={() => onPress(item)}
          >
            <Text style={styles.listText}>{item}</Text>
          </TouchableOpacity>

          {activeSetting === item && (
            <View style={styles.settingContent}>
              <Text style={styles.contentText}>Content for {item}</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 20,
  },
  listItem: {
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  listText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  settingContent: {
    backgroundColor: "rgba(255,255,255,0.05)",
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  contentText: {
    color: "#FFFFFF",
    fontSize: 14,
  },
});

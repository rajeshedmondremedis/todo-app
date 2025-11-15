import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface TodoItemProps {
  text: string;
  completed: boolean;
  onDelete: () => void;
  onEdit: (newText: string) => void;
  onToggleComplete: () => void;
}

export default function TodoItem({
  text,
  completed,
  onDelete,
  onEdit,
  onToggleComplete,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(text);

  const handleEditPress = () => {
    if (isEditing && value.trim()) {
      onEdit(value.trim());
    }
    setIsEditing(!isEditing);
  };

  return (
    <View style={styles.card}>
      {/* Checkbox */}
      <TouchableOpacity onPress={onToggleComplete} style={styles.checkbox}>
        {completed && <Ionicons name="checkmark" size={18} color="#fff" />}
      </TouchableOpacity>

      {/* Task Text or Editable Input */}
      <View style={styles.textContainer}>
        {isEditing ? (
          <TextInput
            value={value}
            onChangeText={setValue}
            style={styles.input}
            placeholder="Update task..."
            placeholderTextColor="#b0b8c2"
          />
        ) : (
          <Text style={[styles.text, completed && styles.completedText]}>{text}</Text>
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={[styles.iconBtn, isEditing ? styles.saveBtn : styles.editBtn]}
          onPress={handleEditPress}
        >
          <Ionicons name={isEditing ? "checkmark" : "pencil"} size={18} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity style={[styles.iconBtn, styles.deleteBtn]} onPress={onDelete}>
          <Ionicons name="trash" size={18} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    marginVertical: 10,
    backgroundColor: "rgba(255,255,255,0.85)",
    borderRadius: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 5,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    backgroundColor: "rgba(59,130,246,0.2)",
  },
  textContainer: {
    flex: 1,
  },
  text: {
    fontSize: 17,
    color: "#1e293b",
    fontWeight: "600",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#9CA3AF",
  },
  input: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#d8dee6",
    color: "#1e293b",
    fontSize: 16,
  },
  actions: {
    flexDirection: "row",
    marginLeft: 10,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 10,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
  },
  editBtn: { backgroundColor: "#3b82f6" },
  saveBtn: { backgroundColor: "#10b981" },
  deleteBtn: { backgroundColor: "#ef4444" },
});

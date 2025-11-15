import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from "react-native";

interface AddTodoProps {
  onAdd: (title: string) => void;
}

export default function AddTodo({ onAdd }: AddTodoProps) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    onAdd(trimmed);
    setText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Enter a task"
        placeholderTextColor="#A6B0C3"
        style={styles.input}
      />

      <TouchableOpacity style={styles.addButton} onPress={handleAdd} activeOpacity={0.8}>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F2A44",
    borderRadius: 14,
    padding: 10,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },

  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 14,
    color: "#E6F7FF",
    fontSize: 16,
  },

  addButton: {
    marginLeft: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#53C5B9",
    borderRadius: 12,
    shadowColor: "#53C5B9",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
  },

  addButtonText: {
    color: "#062230",
    fontWeight: "700",
    fontSize: 16,
  },
});

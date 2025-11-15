import React, { useState } from "react";
import { View, FlatList, StyleSheet, Text, TouchableOpacity } from "react-native";
import TodoInput from "../../components/task/AddTodo";
import TodoItem from "../../components/task/TodoItem";

type Todo = {
  text: string;
  completed: boolean;
  priority: "High" | "Medium" | "Low";
};

export default function Task() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"All" | "Completed" | "Pending">("All");

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    setTodos((prev) => [...prev, { text, completed: false, priority: "Medium" }]);
  };

  const deleteTodo = (index: number) => {
    setTodos((prev) => prev.filter((_, i) => i !== index));
  };

  const editTodo = (index: number, newText: string) => {
    setTodos((prev) => {
      const updated = [...prev];
      updated[index].text = newText;
      return updated;
    });
  };

  const toggleComplete = (index: number) => {
    setTodos((prev) => {
      const updated = [...prev];
      updated[index].completed = !updated[index].completed;
      return updated;
    });
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "All") return true;
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Tasks</Text>
      <Text style={styles.subHeading}>{todos.length} tasks</Text>

      <View style={styles.filters}>
        {(["All", "Completed", "Pending"] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TodoInput onAdd={addTodo} />


      <FlatList
        data={filteredTodos}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TodoItem
            text={item.text}
            completed={item.completed}
            onDelete={() => deleteTodo(index)}
            onEdit={(newText) => editTodo(index, newText)}
            onToggleComplete={() => toggleComplete(index)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            {todos.length === 0 ? "Start by adding your first task ✨" : "No tasks in this filter 😎"}
          </Text>
        }
        contentContainerStyle={{
          paddingBottom: 50,
          flexGrow: filteredTodos.length === 0 ? 1 : undefined,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    paddingTop: 40,
    backgroundColor: "#07122F",
  },
  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#E6F7FF",
  },
  subHeading: {
    color: "#9FB7D6",
    fontSize: 14,
    marginBottom: 20,
  },
  filters: {
    flexDirection: "row",
    marginBottom: 20,
  },
  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginRight: 10,
  },
  filterActive: {
    backgroundColor: "#3B82F6",
  },
  filterText: {
    color: "#E6F7FF",
    fontSize: 14,
    fontWeight: "600",
  },
  filterTextActive: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
  emptyText: {
    marginTop: 40,
    textAlign: "center",
    fontSize: 16,
    color: "#8EA9C9",
  },
});

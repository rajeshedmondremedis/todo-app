import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, FlatList } from "react-native";

const popularSearches = ["Tasks", "Medicine", "Appointments", "Doctors"];
const recentSearches = ["Blood Test", "Dentist", "Yoga Class"];
const categories = [
  { label: "Health", icon: "🩺" },
  { label: "Medicine", icon: "💊" },
  { label: "Appointments", icon: "📅" },
  { label: "Doctors", icon: "👩‍⚕️" },
  { label: "Nutrition", icon: "🥗" },
  { label: "Fitness", icon: "🏋️" },
];
const trending = [
  { title: "Top Doctors Near You", subtitle: "Find the best rated doctors" },
  { title: "Health Checkups", subtitle: "Book checkups conveniently" },
  { title: "Yoga Classes", subtitle: "Stay fit & healthy" },
];

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleClear = () => setSearchQuery("");

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
      <Text style={styles.title}>Search</Text>
      <Text style={styles.subtitle}>Find anything quickly</Text>

      {/* Search Bar */}
      <View style={styles.searchBox}>
        <TextInput
          placeholder="Search here..."
          placeholderTextColor="#A7B0C0"
          style={styles.input}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity style={styles.clearBtn} onPress={handleClear}>
            <Text style={styles.clearText}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <Text style={styles.sectionTitle}>Categories</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
        {categories.map((cat) => (
          <View key={cat.label} style={styles.categoryBtn}>
            <Text style={styles.categoryIcon}>{cat.icon}</Text>
            <Text style={styles.categoryText}>{cat.label}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Popular Searches */}
      <Text style={styles.sectionTitle}>Popular Searches</Text>
      <View style={styles.suggestions}>
        {popularSearches.map((item) => (
          <TouchableOpacity key={item} style={styles.suggestionBtn}>
            <Text style={styles.suggestionText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Searches */}
      <Text style={styles.sectionTitle}>Recent Searches</Text>
      <View style={styles.suggestions}>
        {recentSearches.map((item) => (
          <View key={item} style={[styles.suggestionBtn, { flexDirection: "row", alignItems: "center", justifyContent: "space-between" }]}>
            <Text style={styles.suggestionText}>{item}</Text>
            <TouchableOpacity>
              <Text style={{ color: "#FF4C4C", fontWeight: "700" }}>✕</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Trending Section */}
      <Text style={styles.sectionTitle}>Trending</Text>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={trending}
        keyExtractor={(item) => item.title}
        renderItem={({ item }) => (
          <View style={styles.trendingCard}>
            <Text style={styles.trendingTitle}>{item.title}</Text>
            <Text style={styles.trendingSubtitle}>{item.subtitle}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingRight: 20 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 22,
    paddingTop: 50,
    backgroundColor: "#050F2C",
  },
  title: { fontSize: 34, fontWeight: "800", color: "#FFFFFF", letterSpacing: 0.5 },
  subtitle: { fontSize: 16, color: "#9CA3AF", marginTop: 4, marginBottom: 24 },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(59,130,246,0.1)",
    padding: 16,
    borderRadius: 16,
    marginBottom: 25,
  },
  input: { fontSize: 17, color: "#FFFFFF", flex: 1 },
  clearBtn: { marginLeft: 10 },
  clearText: { color: "#FFF", fontSize: 16 },

  sectionTitle: { marginTop: 20, fontSize: 18, fontWeight: "700", color: "#FFFFFF", marginBottom: 12 },

  suggestions: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  suggestionBtn: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
  suggestionText: { fontSize: 15, color: "#E5E7EB", fontWeight: "600" },

  categories: {},
  categoryBtn: {
    width: 90,
    height: 90,
    backgroundColor: "rgba(59,130,246,0.2)",
    borderRadius: 18,
    marginRight: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  categoryIcon: { fontSize: 24, marginBottom: 4 },
  categoryText: { fontSize: 13, color: "#FFFFFF", fontWeight: "600" },

  trendingCard: {
    width: 180,
    backgroundColor: "rgba(59,130,246,0.25)",
    borderRadius: 18,
    padding: 16,
    marginRight: 12,
     
  },
  trendingTitle: { color: "#FFF", fontWeight: "700", fontSize: 16 },
  trendingSubtitle: { color: "#E0E7FF", fontSize: 13, marginTop: 6 },
});

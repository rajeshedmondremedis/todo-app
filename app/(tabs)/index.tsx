import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";

export default function Dashboard() {
  const tasks = [
    { id: "1", title: "Buy medicine", completed: false },
    { id: "2", title: "Call the doctor", completed: true },
    { id: "3", title: "Finish UI design", completed: false },
    { id: "4", title: "Read book", completed: false },
    { id: "5", title: "Meeting with team", completed: true },
    { id: "6", title: "Workout", completed: false },
    { id: "7", title: "Prepare dinner", completed: false },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: 120 }}
    >
      {/* Greeting */}
      <Text style={styles.greeting}>Welcome Back 👋</Text>
      <Text style={styles.subtitle}>Your dashboard overview</Text>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        {[
          { label: "Tasks", value: 12 },
          { label: "Completed", value: 8 },
          { label: "Appointments", value: 3 },
        ].map((item) => (
          <View key={item.label} style={styles.statsCard}>
            <Text style={styles.statsValue}>{item.value}</Text>
            <Text style={styles.statsLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.quickActions}>
        {[
          { label: "Add Task", icon: "📝" },
          { label: "Appointments", icon: "📅" },
          { label: "Search", icon: "🔎" },
        ].map((item) => (
          <TouchableOpacity key={item.label} style={styles.actionBtn}>
            <Text style={styles.actionIcon}>{item.icon}</Text>
            <Text style={styles.actionText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Upcoming Appointment */}
      <Text style={styles.sectionTitle}>Next Appointment</Text>
      <View style={styles.appointmentCard}>
        <Text style={styles.appointmentTitle}>Dr. Smith</Text>
        <Text style={styles.appointmentTime}>Today • 4:30 PM</Text>
      </View>

      {/* Tasks */}
      <Text style={styles.sectionTitle}>Today's Tasks</Text>
      {tasks.map((item) => (
        <View
          key={item.id}
          style={[
            styles.taskCard,
            item.completed && { backgroundColor: "rgba(16,185,129,0.2)" },
          ]}
        >
          <Text
            style={[
              styles.taskText,
              item.completed && { textDecorationLine: "line-through", color: "#10B981" },
            ]}
          >
            {item.title}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050F2C",
    paddingTop: 50,
    paddingHorizontal: 22,
  },

  greeting: {
    fontSize: 32,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 16,
    color: "#9CA3AF",
    marginBottom: 25,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },

  statsCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    width: "30%",
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  statsValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  statsLabel: {
    fontSize: 13,
    color: "#9CA3AF",
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 12,
  },

  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  actionBtn: {
    backgroundColor: "rgba(255,255,255,0.08)",
    width: "30%",
    paddingVertical: 20,
    borderRadius: 18,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  actionIcon: { fontSize: 26, marginBottom: 6, color: "#FFF" },
  actionText: { fontSize: 14, fontWeight: "600", color: "#FFFFFF" },

  appointmentCard: {
    backgroundColor: "#0A1A40",
    padding: 18,
    borderRadius: 14,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  appointmentTitle: { fontSize: 16, fontWeight: "600", color: "#FFFFFF" },
  appointmentTime: { fontSize: 14, color: "#9CA3AF", marginTop: 4 },

  taskCard: {
    backgroundColor: "rgba(255,255,255,0.08)",
    padding: 16,
    borderRadius: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },

  taskText: {
    color: "#FFFFFF",
    fontSize: 16,
  },
});

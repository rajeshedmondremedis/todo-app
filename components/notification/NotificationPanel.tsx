import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Animated,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  FlatList,
  Dimensions,
} from "react-native";

const { width, height } = Dimensions.get("window");

interface NotificationPanelProps {
  notifications?: string[];
}

export default function NotificationPanel({ notifications = [] }: NotificationPanelProps) {
  const [visible, setVisible] = useState(false);
  const slideAnim = useRef(new Animated.Value(-height)).current; // start off-screen

  // Toggle panel visibility
  const togglePanel = () => {
    if (visible) {
      Animated.timing(slideAnim, {
        toValue: -height,
        duration: 300,
        useNativeDriver: true,
      }).start(() => setVisible(false));
    } else {
      setVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  };

  // Render single notification
  const renderNotification = ({ item }: { item: string }) => (
    <View style={styles.notificationCard}>
      <Text style={styles.notificationText}>{item}</Text>
    </View>
  );

  return (
    <>
      {/* Bell Icon */}
      <TouchableOpacity style={styles.headerButton} onPress={togglePanel}>
        <Text style={styles.bellIcon}>🔔</Text>
        {notifications.length > 0 && <View style={styles.notificationBadge} />}
      </TouchableOpacity>

      {visible && (
        <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
          {/* Semi-transparent overlay */}
          <TouchableWithoutFeedback onPress={togglePanel}>
            <View style={styles.overlay} />
          </TouchableWithoutFeedback>

          {/* Sliding Notification Panel */}
          <Animated.View style={[styles.panel, { transform: [{ translateY: slideAnim }] }]}>
            {/* Close Button */}
            <TouchableOpacity style={styles.closeButton} onPress={togglePanel}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>

            {/* Panel Title */}
            <Text style={styles.panelTitle}>Notifications</Text>

            {/* Notification List */}
            {notifications.length === 0 ? (
              <Text style={styles.emptyText}>No new notifications</Text>
            ) : (
              <FlatList
                data={notifications}
                keyExtractor={(item, index) => index.toString()}
                renderItem={renderNotification}
                style={{ maxHeight: height * 0.6 }}
                showsVerticalScrollIndicator={false}
              />
            )}
          </Animated.View>
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    marginRight: 15,
    backgroundColor: "rgba(255,255,255,0.15)",
    padding: 8,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  bellIcon: {
    fontSize: 24,
  },
  notificationBadge: {
    position: "absolute",
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#EF4444",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 998,
  },
  panel: {
    position: "absolute",
    top: 0,
    left: 10,
    right: 10,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 15,
    zIndex: 999,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
    elevation: 8,
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(0,0,0,0.1)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  closeText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },
  panelTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
    color: "#111",
    textAlign: "center",
  },
  notificationCard: {
    backgroundColor: "#f1f5f9",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 3,
  },
  notificationText: {
    fontSize: 15,
    color: "#111",
  },
  emptyText: {
    fontSize: 15,
    color: "#888",
    textAlign: "center",
    marginVertical: 20,
  },
});

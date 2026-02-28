import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { useTheme } from "../context/ThemeContext";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { colors, theme, toggleTheme } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Home</Text>
        <TouchableOpacity
          style={[styles.themeToggle, { backgroundColor: colors.primaryLight, borderColor: colors.border }]}
          onPress={toggleTheme}
        >
          <Text style={styles.themeToggleText}>
            {theme === "dark" ? "☀️" : "🌙"}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.welcomeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Welcome Home! 🎉</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Your profile has been successfully set up.
        </Text>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#d32f2f" }]}
        onPress={() => navigation.replace("Login")}
      >
        <Text style={styles.buttonText}>Sign Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, justifyContent: "center", padding: 24 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  headerTitle: { fontSize: 28, fontWeight: "700" },
  themeToggle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1.5,
  },
  themeToggleText: { fontSize: 24 },
  welcomeCard: {
    borderWidth: 1.5,
    padding: 24,
    borderRadius: 12,
    marginBottom: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: { fontSize: 28, fontWeight: "800", marginBottom: 10 },
  subtitle: { fontSize: 14, lineHeight: 20 },
  button: {
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#d32f2f",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

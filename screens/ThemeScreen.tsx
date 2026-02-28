import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
} from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ThemeScreen() {
  const { theme, toggleTheme, colors } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.text }]}>Appearance</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Customize your display settings
      </Text>

      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.cardContent}>
          <View>
            <Text style={[styles.cardTitle, { color: colors.text }]}>
              Dark Mode
            </Text>
            <Text style={[styles.cardDescription, { color: colors.textSecondary }]}>
              {theme === "dark" ? "Enabled" : "Disabled"}
            </Text>
          </View>

          <Switch
            value={theme === "dark"}
            onValueChange={toggleTheme}
            trackColor={{
              false: colors.border,
              true: colors.primary,
            }}
            thumbColor={colors.card}
          />
        </View>
      </View>

      <View
        style={[
          styles.previewCard,
          { backgroundColor: colors.primaryLight, borderColor: colors.border },
        ]}
      >
        <Text style={[styles.previewTitle, { color: colors.text }]}>
          {theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </Text>
        <Text style={[styles.previewText, { color: colors.textSecondary }]}>
          {theme === "dark"
            ? "Easy on the eyes at night"
            : "Clear and bright during the day"}
        </Text>
      </View>

      <View style={[styles.infoBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.infoTitle, { color: colors.text }]}>
          Theme Information
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          • Current Theme: <Text style={{ color: colors.primary, fontWeight: "bold" }}>{theme.toUpperCase()}</Text>
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          • Auto-saves your preference
        </Text>
        <Text style={[styles.infoText, { color: colors.textSecondary }]}>
          • Works across all screens
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { flexGrow: 1, padding: 24 },
  title: { fontSize: 32, fontWeight: "800", marginBottom: 8 },
  subtitle: { fontSize: 14, marginBottom: 24 },
  card: {
    borderWidth: 1.5,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: { fontSize: 18, fontWeight: "700", marginBottom: 4 },
  cardDescription: { fontSize: 13 },
  previewCard: {
    borderWidth: 1.5,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    alignItems: "center",
  },
  previewTitle: { fontSize: 20, fontWeight: "800", marginBottom: 8 },
  previewText: { fontSize: 13, textAlign: "center" },
  infoBox: {
    borderWidth: 1.5,
    padding: 16,
    borderRadius: 12,
  },
  infoTitle: { fontSize: 16, fontWeight: "700", marginBottom: 12 },
  infoText: { fontSize: 13, marginBottom: 8, lineHeight: 18 },
});

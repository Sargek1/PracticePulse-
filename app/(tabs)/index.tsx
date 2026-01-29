import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { theme } from "../../src/constants/theme";
import { AppButton } from "../../src/components/AppButton";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>PracticePulse</Text>
      <Text style={styles.subtitle}>Quickly log practice sessions and stay consistent.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today</Text>
        <Text style={styles.cardBody}>No session logged yet.</Text>

        <AppButton
          title="Start Practice Session"
          onPress={() => console.log("Start Practice")}
          style={{ marginTop: theme.spacing.md }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.bg,
    padding: theme.spacing.lg,
    gap: theme.spacing.lg,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.type.h1,
    fontWeight: "800",
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: theme.type.body,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    gap: theme.spacing.sm,
  },
  cardTitle: {
    color: theme.colors.text,
    fontSize: theme.type.h2,
    fontWeight: "700",
  },
  cardBody: {
    color: theme.colors.muted,
    fontSize: theme.type.body,
  },
});
import React from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { EmptyState } from "../components/EmptyState";
import { useAuth } from "../hooks/useAuth";

export default function DetailScreen({ navigation, route }) {
  const { state, removeBook } = useAuth();
  const bookId = route.params?.bookId;
  const book = state.books.find((item) => String(item.id) === String(bookId));

  if (!book) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          title="Book not found"
          message="The selected book was removed or cannot be loaded."
          actionLabel="Back to list"
          onAction={() => navigation.navigate("List")}
        />
      </SafeAreaView>
    );
  }

  const handleDelete = () => {
    Alert.alert("Delete book", "Are you sure you want to delete this entry?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await removeBook(book.id);
            navigation.navigate("List");
          } catch (error) {
            Alert.alert(
              "Delete failed",
              error instanceof Error ? error.message : "Please try again.",
            );
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>Book details</Text>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>

        <View style={styles.infoGrid}>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Genre</Text>
            <Text style={styles.infoValue}>{book.genre}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Status</Text>
            <Text style={styles.infoValue}>{book.status}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Year</Text>
            <Text style={styles.infoValue}>{book.year}</Text>
          </View>
          <View style={styles.infoCard}>
            <Text style={styles.infoLabel}>Pages</Text>
            <Text style={styles.infoValue}>{book.pages}</Text>
          </View>
        </View>

        <View style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{book.description}</Text>
        </View>

        <View style={styles.actionRow}>
          <Pressable
            onPress={() =>
              navigation.navigate("Edit", { bookId: String(book.id) })
            }
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Edit</Text>
          </Pressable>
          <Pressable onPress={handleDelete} style={styles.destructiveButton}>
            <Text style={styles.destructiveButtonText}>Delete</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  content: {
    padding: 20,
    paddingBottom: 28,
  },
  kicker: {
    color: "#0f766e",
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
    fontSize: 12,
  },
  title: {
    marginTop: 10,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "900",
    color: "#0f172a",
  },
  author: {
    marginTop: 8,
    fontSize: 16,
    color: "#475569",
  },
  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 20,
  },
  infoCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  infoLabel: {
    fontSize: 12,
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  infoValue: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "800",
    color: "#0f172a",
  },
  descriptionCard: {
    marginTop: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0f172a",
  },
  description: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    color: "#334155",
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#0f172a",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "800",
  },
  destructiveButton: {
    flex: 1,
    backgroundColor: "#fee2e2",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  destructiveButtonText: {
    color: "#b91c1c",
    fontWeight: "800",
  },
});

import React from "react";
import {
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { BookCard } from "../components/BookCard";
import { EmptyState } from "../components/EmptyState";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { useAuth } from "../hooks/useAuth";
import { useFetchBooks } from "../hooks/useFetchBooks";

export default function ListScreen({ navigation }) {
  const { books, loading, refreshBooks, deleteBook } = useFetchBooks();
  const { signOut, state } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  const handleDelete = (bookId) => {
    Alert.alert("Delete book", "This will remove the book from the library.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteBook(bookId);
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

  if (!books.length && loading) {
    return <LoadingSpinner label="Loading your library..." />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.kicker}>Your library</Text>
          <Text style={styles.title}>Manage books with a single list.</Text>
        </View>
        <Pressable onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </Pressable>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Logged in as</Text>
        <Text style={styles.summaryValue}>
          {state.user?.name || state.user?.email}
        </Text>
      </View>

      <Pressable
        onPress={() => navigation.navigate("Create")}
        style={styles.createButton}
      >
        <Text style={styles.createButtonText}>Add new book</Text>
      </Pressable>

      <FlatList
        data={books}
        keyExtractor={(item) => String(item.id)}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refreshBooks} />
        }
        contentContainerStyle={
          books.length ? styles.listContent : styles.emptyList
        }
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <BookCard
            book={item}
            onPress={() =>
              navigation.navigate("Detail", { bookId: String(item.id) })
            }
            onEdit={() =>
              navigation.navigate("Edit", { bookId: String(item.id) })
            }
            onDelete={() => handleDelete(item.id)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="No books yet"
            message="Create the first entry to start building your library."
            actionLabel="Add a book"
            onAction={() => navigation.navigate("Create")}
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    paddingTop: 16,
    paddingBottom: 14,
  },
  kicker: {
    color: "#0f766e",
    fontSize: 12,
    fontWeight: "800",
    textTransform: "uppercase",
    letterSpacing: 1.1,
  },
  title: {
    marginTop: 6,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: "900",
    color: "#0f172a",
  },
  logoutButton: {
    backgroundColor: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  logoutText: {
    color: "#0f172a",
    fontWeight: "700",
  },
  summaryCard: {
    backgroundColor: "#0f172a",
    borderRadius: 20,
    padding: 18,
  },
  summaryLabel: {
    color: "#94a3b8",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  summaryValue: {
    marginTop: 8,
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },
  createButton: {
    marginTop: 14,
    marginBottom: 12,
    backgroundColor: "#0f766e",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  createButtonText: {
    color: "#fff",
    fontWeight: "800",
  },
  listContent: {
    paddingBottom: 28,
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: "center",
  },
});

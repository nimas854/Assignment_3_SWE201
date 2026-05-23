import React, { useEffect } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { BOOK_GENRES, BOOK_STATUSES, EMPTY_BOOK_FORM } from "../config";
import { useAuth } from "../hooks/useAuth";
import { useForm } from "../hooks/useForm";

export default function EditScreen({ navigation, route }) {
  const { state, saveBook } = useAuth();
  const bookId = route.params?.bookId;
  const book = state.books.find((item) => String(item.id) === String(bookId));
  const { values, setValues, setFieldValue } = useForm(EMPTY_BOOK_FORM);

  useEffect(() => {
    if (book) {
      setValues({
        title: book.title || "",
        author: book.author || "",
        genre: book.genre || BOOK_GENRES[0],
        status: book.status || BOOK_STATUSES[0],
        year: String(book.year || ""),
        pages: String(book.pages || ""),
        description: book.description || "",
      });
    }
  }, [book, setValues]);

  if (!book) {
    return (
      <View style={styles.missingWrap}>
        <Text style={styles.missingTitle}>Book not available.</Text>
        <Text style={styles.missingText}>
          It may have been removed from the list.
        </Text>
      </View>
    );
  }

  const handleSave = async () => {
    try {
      const savedBook = await saveBook(book.id, values);
      navigation.replace("Detail", { bookId: String(savedBook.id) });
    } catch (error) {
      Alert.alert(
        "Update failed",
        error instanceof Error ? error.message : "Please try again.",
      );
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>Edit entry</Text>
        <Text style={styles.title}>Update the selected book.</Text>

        <View style={styles.card}>
          <Field
            label="Title"
            value={values.title}
            onChangeText={(text) => setFieldValue("title", text)}
          />
          <Field
            label="Author"
            value={values.author}
            onChangeText={(text) => setFieldValue("author", text)}
          />

          <Text style={styles.label}>Genre</Text>
          <OptionChips
            options={BOOK_GENRES}
            value={values.genre}
            onChange={(nextValue) => setFieldValue("genre", nextValue)}
          />

          <Text style={styles.label}>Status</Text>
          <OptionChips
            options={BOOK_STATUSES}
            value={values.status}
            onChange={(nextValue) => setFieldValue("status", nextValue)}
          />

          <View style={styles.row}>
            <View style={styles.halfField}>
              <Field
                label="Year"
                value={values.year}
                keyboardType="numeric"
                onChangeText={(text) => setFieldValue("year", text)}
              />
            </View>
            <View style={styles.halfField}>
              <Field
                label="Pages"
                value={values.pages}
                keyboardType="numeric"
                onChangeText={(text) => setFieldValue("pages", text)}
              />
            </View>
          </View>

          <Text style={styles.label}>Description</Text>
          <TextInput
            value={values.description}
            onChangeText={(text) => setFieldValue("description", text)}
            placeholder="Short summary of the book"
            multiline
            textAlignVertical="top"
            style={[styles.input, styles.textArea]}
          />

          <Pressable onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveButtonText}>
              {state.loading ? "Saving..." : "Update book"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({ label, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput {...inputProps} style={styles.input} />
    </View>
  );
}

function OptionChips({ options, value, onChange }) {
  return (
    <View style={styles.chipGroup}>
      {options.map((option) => {
        const selected = option === value;

        return (
          <Pressable
            key={option}
            onPress={() => onChange(option)}
            style={({ pressed }) => [
              styles.chip,
              selected && styles.chipSelected,
              pressed && styles.chipPressed,
            ]}
          >
            <Text
              style={[styles.chipText, selected && styles.chipTextSelected]}
            >
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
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
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "900",
    color: "#0f172a",
  },
  card: {
    marginTop: 18,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  label: {
    color: "#0f172a",
    fontWeight: "700",
    marginBottom: 8,
  },
  field: {
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#0f172a",
  },
  textArea: {
    minHeight: 110,
  },
  chipGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#f8fafc",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  chipSelected: {
    backgroundColor: "#0f172a",
    borderColor: "#0f172a",
  },
  chipPressed: {
    opacity: 0.9,
  },
  chipText: {
    color: "#0f172a",
    fontWeight: "700",
  },
  chipTextSelected: {
    color: "#fff",
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
  saveButton: {
    marginTop: 16,
    backgroundColor: "#0f172a",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "800",
  },
  missingWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  missingTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#0f172a",
  },
  missingText: {
    marginTop: 10,
    color: "#475569",
    textAlign: "center",
  },
});

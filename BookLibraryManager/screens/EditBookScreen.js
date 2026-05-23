// screens/EditBookScreen.js
// Pre-filled form to edit an existing book record

import React, { useEffect } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { updateBook } from "../api/booksApi";
import useForm from "../hooks/useForm";
import { useAppContext, useCategoriesState } from "../store/AppContext";
import { ACTION_TYPES } from "../store/appReducer";
import { validateBookForm } from "../utils/helpers";

const STATUS_OPTIONS = ["available", "borrowed", "reserved"];

const EditBookScreen = ({ navigation, route }) => {
  const { book } = route.params; // passed from BookDetailScreen
  const { dispatch } = useAppContext();
  const { categories } = useCategoriesState();

  const { values, errors, submitting, handleChange, handleSubmit, setValues } =
    useForm(
      {
        title: book.title || "",
        author: book.author || "",
        isbn: book.isbn || "",
        categoryId: book.categoryId || "",
        status: book.status || "available",
        description: book.description || "",
        publishedYear: String(book.publishedYear || ""),
      },
      validateBookForm,
    );

  const onSubmit = async (formValues) => {
    try {
      const updated = await updateBook(book.id, {
        ...formValues,
        id: book.id,
        categoryId: parseInt(formValues.categoryId, 10),
        publishedYear: parseInt(formValues.publishedYear, 10),
        createdAt: book.createdAt,
      });

      // Update global state immediately so list reflects change
      dispatch({ type: ACTION_TYPES.UPDATE_BOOK, payload: updated });

      Alert.alert("Success", "Book updated successfully!", [
        { text: "OK", onPress: () => navigation.goBack() },
      ]);
    } catch (err) {
      Alert.alert(
        "Error",
        err.message || "Failed to update. Please try again.",
      );
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <FormField label="Title *" error={errors.title}>
          <TextInput
            style={[styles.input, errors.title && styles.inputError]}
            value={values.title}
            onChangeText={(v) => handleChange("title", v)}
          />
        </FormField>

        <FormField label="Author *" error={errors.author}>
          <TextInput
            style={[styles.input, errors.author && styles.inputError]}
            value={values.author}
            onChangeText={(v) => handleChange("author", v)}
          />
        </FormField>

        <FormField label="ISBN *" error={errors.isbn}>
          <TextInput
            style={[styles.input, errors.isbn && styles.inputError]}
            value={values.isbn}
            onChangeText={(v) => handleChange("isbn", v)}
          />
        </FormField>

        <FormField label="Published Year *" error={errors.publishedYear}>
          <TextInput
            style={[styles.input, errors.publishedYear && styles.inputError]}
            value={values.publishedYear}
            onChangeText={(v) => handleChange("publishedYear", v)}
            keyboardType="numeric"
            maxLength={4}
          />
        </FormField>

        <FormField label="Category *" error={errors.categoryId}>
          <View
            style={[
              styles.categoryWrap,
              errors.categoryId && styles.inputError,
            ]}
          >
            <CategoryPills
              categories={categories}
              value={values.categoryId}
              onChange={(v) => handleChange("categoryId", String(v))}
            />
          </View>
        </FormField>

        <FormField label="Status">
          <View style={styles.statusRow}>
            {STATUS_OPTIONS.map((s) => (
              <TouchableOpacity
                key={s}
                style={[
                  styles.statusPill,
                  values.status === s && styles.statusPillActive,
                ]}
                onPress={() => handleChange("status", s)}
              >
                <Text
                  style={[
                    styles.statusPillText,
                    values.status === s && styles.statusPillTextActive,
                  ]}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </FormField>

        <FormField label="Description (optional)">
          <TextInput
            style={[styles.input, styles.textArea]}
            value={values.description}
            onChangeText={(v) => handleChange("description", v)}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </FormField>

        <TouchableOpacity
          style={[styles.submitBtn, submitting && styles.submitBtnDisabled]}
          onPress={() => handleSubmit(onSubmit)}
          disabled={submitting}
        >
          <Text style={styles.submitBtnText}>
            {submitting ? "Saving..." : "💾  Save Changes"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const FormField = ({ label, error, children }) => (
  <View style={styles.field}>
    <Text style={styles.label}>{label}</Text>
    {children}
    {!!error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);

const CategoryPills = ({ categories, value, onChange }) => (
  <View style={styles.pillGrid}>
    {categories.length === 0 ? (
      <Text style={styles.helperText}>No categories available yet.</Text>
    ) : (
      categories.map((cat) => {
        const selected = String(value) === String(cat.id);

        return (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryPill, selected && styles.categoryPillActive]}
            onPress={() => onChange(cat.id)}
          >
            <Text
              style={[
                styles.categoryPillText,
                selected && styles.categoryPillTextActive,
              ]}
            >
              {cat.name}
            </Text>
          </TouchableOpacity>
        );
      })
    )}
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8fafc" },
  content: { padding: 20, gap: 4, paddingBottom: 40 },
  field: { marginBottom: 4 },
  label: { fontSize: 14, fontWeight: "600", color: "#374151", marginBottom: 6 },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: "#0f172a",
  },
  inputError: { borderColor: "#ef4444" },
  textArea: { height: 100 },
  errorText: { color: "#ef4444", fontSize: 12, marginTop: 3 },
  categoryWrap: {
    backgroundColor: "#fff",
    borderWidth: 1.5,
    borderColor: "#e2e8f0",
    borderRadius: 12,
    padding: 10,
  },
  pillGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  categoryPill: {
    backgroundColor: "#f1f5f9",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "transparent",
  },
  categoryPillActive: { backgroundColor: "#6366f1", borderColor: "#6366f1" },
  categoryPillText: { fontSize: 13, fontWeight: "600", color: "#475569" },
  categoryPillTextActive: { color: "#fff" },
  helperText: { color: "#64748b", fontSize: 13 },
  statusRow: { flexDirection: "row", gap: 10 },
  statusPill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "transparent",
  },
  statusPillActive: { backgroundColor: "#6366f1", borderColor: "#6366f1" },
  statusPillText: { fontSize: 13, fontWeight: "600", color: "#475569" },
  statusPillTextActive: { color: "#fff" },
  submitBtn: {
    backgroundColor: "#6366f1",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    marginTop: 16,
  },
  submitBtnDisabled: { opacity: 0.6 },
  submitBtnText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});

export default EditBookScreen;

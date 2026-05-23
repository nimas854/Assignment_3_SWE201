// screens/BookDetailScreen.js
// Shows full details of a single book with Edit and Delete options

import React, { useEffect, useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { deleteBook, getBookById } from '../api/booksApi';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppContext, useBooksState, useCategoriesState } from '../store/AppContext';
import { ACTION_TYPES } from '../store/appReducer';
import {
  formatDate,
  getCategoryName,
  getStatusColor,
  getStatusLabel,
} from '../utils/helpers';

const BookDetailScreen = ({ navigation, route }) => {
  const { bookId } = route.params;
  const { dispatch } = useAppContext();
  const { selectedBook } = useBooksState();
  const { categories } = useCategoriesState();

  const [book, setBook] = useState(selectedBook);
  const [loading, setLoading] = useState(!selectedBook);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState(null);

  // If selectedBook isn't set (e.g. deep link), fetch from API
  useEffect(() => {
    if (!book || book.id !== bookId) {
      fetchDetail();
    }
  }, [bookId]);

  const fetchDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getBookById(bookId);
      setBook(data);
    } catch {
      setError('Could not load book details. Please go back and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Book',
      `Are you sure you want to delete "${book.title}"? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: confirmDelete,
        },
      ]
    );
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteBook(book.id);
      dispatch({ type: ACTION_TYPES.DELETE_BOOK, payload: book.id });
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Failed to delete book. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading details..." />;
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryBtn} onPress={fetchDetail}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }
  if (!book) return null;

  const statusColor = getStatusColor(book.status);
  const categoryName = getCategoryName(categories, book.categoryId);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Status */}
      <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
        <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
        <Text style={[styles.statusText, { color: statusColor }]}>
          {getStatusLabel(book.status)}
        </Text>
      </View>

      {/* Title & Author */}
      <Text style={styles.title}>{book.title}</Text>
      <Text style={styles.author}>by {book.author}</Text>

      {/* Meta info */}
      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Category</Text>
          <Text style={styles.metaValue}>{categoryName}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Published</Text>
          <Text style={styles.metaValue}>{book.publishedYear}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Added</Text>
          <Text style={styles.metaValue}>{formatDate(book.createdAt)}</Text>
        </View>
      </View>

      {/* ISBN */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>ISBN</Text>
        <Text style={styles.sectionValue}>{book.isbn}</Text>
      </View>

      {/* Description */}
      {!!book.description && (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{book.description}</Text>
        </View>
      )}

      {/* Action buttons */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('EditBook', { book })}
        >
          <Text style={styles.editBtnText}>✏️  Edit Book</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={handleDelete}
          disabled={deleting}
        >
          <Text style={styles.deleteBtnText}>
            {deleting ? 'Deleting...' : '🗑️  Delete'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  content: { padding: 20, gap: 12 },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 32, gap: 12 },
  errorText: { color: '#dc2626', fontSize: 15, textAlign: 'center' },
  retryBtn: { backgroundColor: '#6366f1', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
  retryText: { color: '#fff', fontWeight: '600' },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 6,
  },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { fontSize: 13, fontWeight: '600' },
  title: { fontSize: 26, fontWeight: '800', color: '#0f172a', lineHeight: 32 },
  author: { fontSize: 16, color: '#64748b' },
  metaRow: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    gap: 8,
    marginTop: 8,
  },
  metaItem: { flex: 1, alignItems: 'center' },
  metaLabel: { fontSize: 11, color: '#94a3b8', fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  metaValue: { fontSize: 14, fontWeight: '700', color: '#1e293b', marginTop: 4, textAlign: 'center' },
  section: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    gap: 6,
  },
  sectionLabel: { fontSize: 12, fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 0.5 },
  sectionValue: { fontSize: 15, color: '#0f172a', fontWeight: '500' },
  description: { fontSize: 15, color: '#334155', lineHeight: 22 },
  actions: { flexDirection: 'row', gap: 12, marginTop: 8 },
  editBtn: {
    flex: 1,
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  editBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  deleteBtn: {
    flex: 1,
    backgroundColor: '#fef2f2',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#fecaca',
  },
  deleteBtnText: { color: '#ef4444', fontWeight: '700', fontSize: 15 },
});

export default BookDetailScreen;

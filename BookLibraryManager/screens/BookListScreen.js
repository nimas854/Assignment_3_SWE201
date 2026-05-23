// screens/BookListScreen.js
// Main screen — shows all books with search, filter, and navigation to detail/create

import React, { useEffect, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  RefreshControl,
} from 'react-native';
import BookCard from '../components/BookCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import useFetchBooks from '../hooks/useFetchBooks';
import useAuth from '../hooks/useAuth';
import { useAppContext, useBooksState, useCategoriesState, useFiltersState } from '../store/AppContext';
import { ACTION_TYPES } from '../store/appReducer';

const STATUS_OPTIONS = ['', 'available', 'borrowed', 'reserved'];
const STATUS_LABELS = { '': 'All', available: 'Available', borrowed: 'Borrowed', reserved: 'Reserved' };

const BookListScreen = ({ navigation }) => {
  const { dispatch } = useAppContext();
  const { books, loading, error } = useBooksState();
  const { categories } = useCategoriesState();
  const { filters } = useFiltersState();
  const { fetchBooks, retry } = useFetchBooks();
  const { logout } = useAuth();
  const [refreshing, setRefreshing] = useState(false);

  // Fetch books on mount and whenever filters change
  useEffect(() => {
    fetchBooks();
  }, [filters]);

  // Pull-to-refresh handler
  const onRefresh = async () => {
    setRefreshing(true);
    await fetchBooks();
    setRefreshing(false);
  };

  const handleSearchChange = (text) => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: { search: text } });
  };

  const handleStatusFilter = (status) => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: { status } });
  };

  const handleCategoryFilter = (categoryId) => {
    dispatch({ type: ACTION_TYPES.SET_FILTERS, payload: { categoryId } });
  };

  const handleBookPress = (book) => {
    dispatch({ type: ACTION_TYPES.SET_SELECTED_BOOK, payload: book });
    navigation.navigate('BookDetail', { bookId: book.id });
  };

  if (loading && !refreshing) return <LoadingSpinner message="Loading books..." />;

  return (
    <View style={styles.container}>
      {/* Search bar */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  Search by title..."
          placeholderTextColor="#94a3b8"
          value={filters.search}
          onChangeText={handleSearchChange}
        />
        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.logoutText}>Out</Text>
        </TouchableOpacity>
      </View>

      {/* Status filter pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pillRow} contentContainerStyle={styles.pillContent}>
        {STATUS_OPTIONS.map((s) => (
          <TouchableOpacity
            key={s}
            style={[styles.pill, filters.status === s && styles.pillActive]}
            onPress={() => handleStatusFilter(s)}
          >
            <Text style={[styles.pillText, filters.status === s && styles.pillTextActive]}>
              {STATUS_LABELS[s]}
            </Text>
          </TouchableOpacity>
        ))}
        {/* Category filter */}
        <View style={styles.divider} />
        <TouchableOpacity
          style={[styles.pill, filters.categoryId === '' && styles.pillActive]}
          onPress={() => handleCategoryFilter('')}
        >
          <Text style={[styles.pillText, filters.categoryId === '' && styles.pillTextActive]}>All Categories</Text>
        </TouchableOpacity>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.pill, filters.categoryId === cat.id && styles.pillActive]}
            onPress={() => handleCategoryFilter(cat.id)}
          >
            <Text style={[styles.pillText, filters.categoryId === cat.id && styles.pillTextActive]}>{cat.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Error state */}
      {!!error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
          <TouchableOpacity onPress={retry} style={styles.retryBtn}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Book list */}
      <FlatList
        data={books}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <BookCard book={item} categories={categories} onPress={() => handleBookPress(item)} />
        )}
        contentContainerStyle={books.length === 0 ? { flex: 1 } : { paddingBottom: 100 }}
        ListEmptyComponent={
          <EmptyState
            title="No books found"
            subtitle="Try adjusting your filters or add a new book."
          />
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#6366f1" />}
      />

      {/* FAB — Add book */}
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('CreateBook')}>
        <Text style={styles.fabText}>+ Add Book</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    gap: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#0f172a',
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
  },
  logoutBtn: {
    backgroundColor: '#fef2f2',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
  },
  logoutText: { color: '#ef4444', fontWeight: '700', fontSize: 13 },
  pillRow: { maxHeight: 52 },
  pillContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    borderWidth: 1.5,
    borderColor: 'transparent',
  },
  pillActive: { backgroundColor: '#6366f1', borderColor: '#6366f1' },
  pillText: { fontSize: 13, fontWeight: '500', color: '#475569' },
  pillTextActive: { color: '#fff' },
  divider: { width: 1, height: 24, backgroundColor: '#e2e8f0', marginHorizontal: 4 },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2',
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 10,
    padding: 12,
    gap: 10,
  },
  errorText: { flex: 1, color: '#dc2626', fontSize: 13 },
  retryBtn: { backgroundColor: '#dc2626', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  retryText: { color: '#fff', fontWeight: '600', fontSize: 13 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    backgroundColor: '#6366f1',
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 14,
    shadowColor: '#6366f1',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  fabText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});

export default BookListScreen;

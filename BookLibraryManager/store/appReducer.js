// store/appReducer.js
// Pure reducer function — handles all global state transitions

export const initialState = {
  // ── Auth ──────────────────────────────────
  user: null,
  token: null,
  isAuthenticated: false,

  // ── Books ─────────────────────────────────
  books: [],
  selectedBook: null,

  // ── Categories ────────────────────────────
  categories: [],

  // ── Filters ───────────────────────────────
  filters: {
    search: '',
    categoryId: '',
    status: '',
  },

  // ── UI / Loading / Errors ─────────────────
  loading: false,
  error: null,
};

// Action type constants — keeps dispatch calls type-safe
export const ACTION_TYPES = {
  // Auth
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGOUT: 'LOGOUT',

  // Books
  SET_BOOKS: 'SET_BOOKS',
  ADD_BOOK: 'ADD_BOOK',
  UPDATE_BOOK: 'UPDATE_BOOK',
  DELETE_BOOK: 'DELETE_BOOK',
  SET_SELECTED_BOOK: 'SET_SELECTED_BOOK',

  // Categories
  SET_CATEGORIES: 'SET_CATEGORIES',

  // Filters
  SET_FILTERS: 'SET_FILTERS',
  RESET_FILTERS: 'RESET_FILTERS',

  // UI
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
};

const appReducer = (state, action) => {
  switch (action.type) {

    // ── Auth ──────────────────────────────────────────────────────────────────
    case ACTION_TYPES.LOGIN_SUCCESS:
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        error: null,
      };

    case ACTION_TYPES.LOGOUT:
      return {
        ...initialState, // reset everything on logout
      };

    // ── Books ─────────────────────────────────────────────────────────────────
    case ACTION_TYPES.SET_BOOKS:
      return { ...state, books: action.payload };

    case ACTION_TYPES.ADD_BOOK:
      return { ...state, books: [action.payload, ...state.books] };

    case ACTION_TYPES.UPDATE_BOOK:
      return {
        ...state,
        books: state.books.map((book) =>
          book.id === action.payload.id ? action.payload : book
        ),
        // Also update selectedBook if it's open
        selectedBook:
          state.selectedBook?.id === action.payload.id
            ? action.payload
            : state.selectedBook,
      };

    case ACTION_TYPES.DELETE_BOOK:
      return {
        ...state,
        books: state.books.filter((book) => book.id !== action.payload),
      };

    case ACTION_TYPES.SET_SELECTED_BOOK:
      return { ...state, selectedBook: action.payload };

    // ── Categories ────────────────────────────────────────────────────────────
    case ACTION_TYPES.SET_CATEGORIES:
      return { ...state, categories: action.payload };

    // ── Filters ───────────────────────────────────────────────────────────────
    case ACTION_TYPES.SET_FILTERS:
      return {
        ...state,
        filters: { ...state.filters, ...action.payload },
      };

    case ACTION_TYPES.RESET_FILTERS:
      return {
        ...state,
        filters: { search: '', categoryId: '', status: '' },
      };

    // ── UI ────────────────────────────────────────────────────────────────────
    case ACTION_TYPES.SET_LOADING:
      return { ...state, loading: action.payload };

    case ACTION_TYPES.SET_ERROR:
      return { ...state, error: action.payload, loading: false };

    case ACTION_TYPES.CLEAR_ERROR:
      return { ...state, error: null };

    default:
      return state;
  }
};

export default appReducer;

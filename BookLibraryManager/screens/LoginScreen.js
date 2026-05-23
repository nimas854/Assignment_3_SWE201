// screens/LoginScreen.js
// Authentication screen with username/password form

import React, { useEffect } from 'react';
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
} from 'react-native';
import useAuth from '../hooks/useAuth';
import useForm from '../hooks/useForm';
import { validateLoginForm } from '../utils/helpers';
import { useAuthState } from '../store/AppContext';
import LoadingSpinner from '../components/LoadingSpinner';

const LoginScreen = ({ navigation }) => {
  const { login, loading, error } = useAuth();
  const { isAuthenticated } = useAuthState();

  const { values, errors, handleChange, handleSubmit } = useForm(
    { username: '', password: '' },
    validateLoginForm
  );

  // Navigate away once authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigation.replace('Main');
    }
  }, [isAuthenticated]);

  const onSubmit = async (formValues) => {
    const success = await login(formValues.username, formValues.password);
    if (!success && error) {
      Alert.alert('Login Failed', error);
    }
  };

  if (loading) return <LoadingSpinner message="Signing in..." />;

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.emoji}>📚</Text>
          <Text style={styles.appName}>BookShelf</Text>
          <Text style={styles.tagline}>Your personal library manager</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.label}>Username</Text>
          <TextInput
            style={[styles.input, errors.username && styles.inputError]}
            placeholder="Enter username"
            placeholderTextColor="#94a3b8"
            autoCapitalize="none"
            value={values.username}
            onChangeText={(v) => handleChange('username', v)}
          />
          {!!errors.username && <Text style={styles.errorText}>{errors.username}</Text>}

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[styles.input, errors.password && styles.inputError]}
            placeholder="Enter password"
            placeholderTextColor="#94a3b8"
            secureTextEntry
            value={values.password}
            onChangeText={(v) => handleChange('password', v)}
          />
          {!!errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          {/* Global API error */}
          {!!error && (
            <View style={styles.errorBanner}>
              <Text style={styles.errorBannerText}>⚠️ {error}</Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.button}
            onPress={() => handleSubmit(onSubmit)}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>Sign In</Text>
          </TouchableOpacity>

          {/* Hint for demo credentials */}
          <Text style={styles.hint}>Demo: admin / password123</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 8,
  },
  appName: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: -0.5,
  },
  tagline: {
    fontSize: 15,
    color: '#64748b',
    marginTop: 4,
  },
  form: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 3,
    gap: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: '#0f172a',
    backgroundColor: '#f8fafc',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 12,
    marginTop: 2,
  },
  errorBanner: {
    backgroundColor: '#fef2f2',
    borderRadius: 10,
    padding: 12,
    marginTop: 8,
  },
  errorBannerText: {
    color: '#dc2626',
    fontSize: 13,
  },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  hint: {
    textAlign: 'center',
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 12,
  },
});

export default LoginScreen;

// navigation/AppNavigator.js
// React Navigation stack setup — handles auth gate and screen routing

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuthState } from '../store/AppContext';

// Screens
import LoginScreen from '../screens/LoginScreen';
import BookListScreen from '../screens/BookListScreen';
import BookDetailScreen from '../screens/BookDetailScreen';
import CreateBookScreen from '../screens/CreateBookScreen';
import EditBookScreen from '../screens/EditBookScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  const { isAuthenticated } = useAuthState();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#6366f1' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#f8fafc' },
        }}
      >
        {!isAuthenticated ? (
          // ── Auth stack ──────────────────────────────────────────────
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          // ── Authenticated stack ─────────────────────────────────────
          <>
            <Stack.Screen
              name="Main"
              component={BookListScreen}
              options={{ title: '📚 BookShelf' }}
            />
            <Stack.Screen
              name="BookDetail"
              component={BookDetailScreen}
              options={{ title: 'Book Details' }}
            />
            <Stack.Screen
              name="CreateBook"
              component={CreateBookScreen}
              options={{ title: 'Add New Book' }}
            />
            <Stack.Screen
              name="EditBook"
              component={EditBookScreen}
              options={{ title: 'Edit Book' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;

// App.js
// Entry point — wraps app in global state provider and renders navigation

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from './store/AppContext';
import AppNavigator from './navigation/AppNavigator';

export default function App() {
  return (
    <AppProvider>
      <StatusBar style="light" />
      <AppNavigator />
    </AppProvider>
  );
}

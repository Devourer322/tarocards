import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/auth/AuthContext';
import { RootNavigator } from './src/navigation/RootNavigator';
import { getHealth } from './src/api/client';
import { API_BASE_URL } from './src/config/env';

function HealthBanner() {
  const [label, setLabel] = useState<string>('API: проверка…');

  useEffect(() => {
    void (async () => {
      try {
        const health = await getHealth();
        setLabel(`API (${API_BASE_URL}): ${health.status}`);
      } catch {
        setLabel(`API (${API_BASE_URL}): недоступен`);
      }
    })();
  }, []);

  return (
    <View style={styles.banner}>
      <Text style={styles.bannerText} numberOfLines={2}>
        {label}
      </Text>
    </View>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor="#120a1c" />
      <AuthProvider>
        <HealthBanner />
        <RootNavigator />
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#2a1a40',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  bannerText: {
    color: '#c9b8e0',
    fontSize: 11,
  },
});

export default App;
import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { API_BASE_URL } from '../config/env';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuth } from '../auth/AuthContext';
import { ProfileHeaderButton } from '../components/ProfileHeaderButton';
import { HomeScreen } from '../screens/HomeScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { PracticeScreen } from '../screens/PracticeScreen';
import { getPracticeDefinition } from '../practices/practice-catalog';
import type { ImplementedReadingId } from '../practices/implemented-readings';
import type { MainTabParamList, RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

type HomeNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

function openProfile(navigation: HomeNav) {
  navigation.getParent()?.navigate('Profile');
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1a1028' },
        headerTintColor: '#f5e6c8',
        headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        tabBarStyle: { backgroundColor: '#1a1028' },
        tabBarActiveTintColor: '#e8c547',
        tabBarInactiveTintColor: '#8f7dad',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={({ navigation }) => ({
          title: 'Аркана',
          headerRight: () => (
            <ProfileHeaderButton onPress={() => openProfile(navigation as HomeNav)} />
          ),
        })}
      />
      <Tab.Screen name="History" component={HistoryScreen} options={{ title: 'История' }} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { user, loading, bootError, refreshUser } = useAuth();

  if (loading) {
    return (
      <View style={styles.boot}>
        <ActivityIndicator color="#e8c547" size="large" />
        <Text style={styles.bootText}>Аркана</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View style={styles.boot}>
        <Text style={styles.bootText}>Не удалось подключиться</Text>
        <Text style={styles.hint}>API: {API_BASE_URL}</Text>
        <Text style={styles.error}>{bootError ?? 'Проверьте API и перезапустите приложение'}</Text>
        <Pressable style={styles.retry} onPress={() => void refreshUser()}>
          <Text style={styles.retryText}>Повторить</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerStyle: { backgroundColor: '#1a1028' }, headerTintColor: '#f5e6c8' }}>
        <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Профиль' }} />
        <Stack.Screen
          name="Practice"
          component={PracticeScreen}
          options={({ route }) => ({
            title:
              getPracticeDefinition(route.params.readingId as ImplementedReadingId)?.title ??
              'Практика',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  boot: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#120a1c',
    padding: 24,
  },
  bootText: {
    marginTop: 12,
    color: '#f5e6c8',
    fontSize: 18,
    textAlign: 'center',
  },
  hint: {
    marginTop: 8,
    color: '#a894c9',
    fontSize: 12,
    textAlign: 'center',
  },
  error: {
    marginTop: 8,
    color: '#ff8a8a',
    textAlign: 'center',
    lineHeight: 20,
  },
  retry: {
    marginTop: 20,
    backgroundColor: '#e8c547',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryText: {
    color: '#1a1028',
    fontWeight: '600',
  },
});
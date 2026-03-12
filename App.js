import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './navigation/AppNavigator';
import { PhotoProvider } from './state/PhotoContext';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PhotoProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <AppNavigator />
        </NavigationContainer>
      </PhotoProvider>
    </GestureHandlerRootView>
  );
}
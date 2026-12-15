import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomePage from './src/pantallas/homepage';
import CameraPage from './src/pantallas/camerapage';
import { colores } from './src/tema';

const Stack = createNativeStackNavigator();

const tema = {
  ...DarkTheme,
  colors: { ...DarkTheme.colors, background: colores.fondo, primary: colores.verde },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer theme={tema}>
        <Stack.Navigator initialRouteName="Inicio" screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Inicio" component={HomePage} />
          <Stack.Screen name="Camara" component={CameraPage} options={{ animation: 'slide_from_right' }} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}

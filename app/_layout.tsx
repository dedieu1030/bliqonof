import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Import global styles
import '../global.css';

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 2,
    },
  },
});

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    // System fonts are loaded by default
    // Add custom fonts here if needed
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <Stack>
          <Stack.Screen 
            name="(tabs)" 
            options={{ 
              headerShown: false,
              title: 'Inventory App'
            }} 
          />
          <Stack.Screen 
            name="article/[id]" 
            options={{ 
              title: 'Article Details',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="article/new" 
            options={{ 
              title: 'New Article',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="category/[id]" 
            options={{ 
              title: 'Category Details',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="category/new" 
            options={{ 
              title: 'New Category',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="movement/[id]" 
            options={{ 
              title: 'Movement Details',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="movement/new" 
            options={{ 
              title: 'New Movement',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="scan" 
            options={{ 
              title: 'Scan Barcode',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="settings" 
            options={{ 
              title: 'Settings',
              presentation: 'modal'
            }} 
          />
          <Stack.Screen 
            name="profile" 
            options={{ 
              title: 'Profile',
              presentation: 'modal'
            }} 
          />
        </Stack>
        <StatusBar style="auto" />
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}


import { Stack } from 'expo-router';
import { useColorScheme } from 'react-native';
import ThemeProvider from '../context/ThemeContext'; // Changement ici : import par défaut

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen 
          name="(tabs)" 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="+not-found" 
          options={{ title: 'Page non trouvée' }} 
        />
      </Stack>
    </ThemeProvider>
  );
}
import { Stack } from 'expo-router';
import { PaperProvider } from 'react-native-paper';

export default function Layout() {
  return (
    <PaperProvider>
      <Stack>
        <Stack.Screen 
          name="index" 
          options={{ 
            title: 'Maize Excel Viewer',
            headerShown: false 
          }} 
        />
      </Stack>
    </PaperProvider>
  );
}

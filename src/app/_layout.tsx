import { Stack } from 'expo-router'
import '../../global.css'
export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }} initialRouteName='(tabs)'>
      <Stack.Screen name='onboarding' />
      <Stack.Screen name='(auth)' />
      <Stack.Screen name='(tabs)' />
    </Stack>
  )
}

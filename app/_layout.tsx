import '@/global.css';
import { Stack } from "expo-router";


/**
 * Configures the root layout and navigation stack for the application.
 *
 * All screens within the stack will have headers hidden.
 */
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }}/>;
}

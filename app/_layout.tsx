import '@/global.css';
import { Stack } from "expo-router";


/**
 * Renders the root navigation layout with headers hidden on all screens.
 */
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }}/>;
}

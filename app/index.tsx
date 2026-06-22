import { Redirect } from "expo-router";

/**
 * Redirects the root route to the tabs navigation.
 *
 * @returns A redirect component that navigates to the tabs layout.
 */
export default function Index() {
    return <Redirect href="/(tabs)" />;
}

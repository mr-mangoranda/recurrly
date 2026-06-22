import { Redirect } from "expo-router";

/**
 * Redirects to the tabs navigation on page load.
 */
export default function Index() {
    return <Redirect href="/(tabs)" />;
}

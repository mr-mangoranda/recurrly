import { Redirect } from "expo-router";

/**
 * Serves as the root route handler, forwarding to the tabs navigation.
 *
 * @returns A `Redirect` component to the tabs layout.
 */
export default function Index() {
    return <Redirect href="/(tabs)" />;
}

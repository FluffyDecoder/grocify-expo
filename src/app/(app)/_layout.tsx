import { useAuth } from '@clerk/expo';
import { Redirect, Stack } from 'expo-router';

export default function AppLayout() {
  const { isLoaded, isSignedIn } = useAuth({
    treatPendingAsSignedOut: false,
  });

  if (!isLoaded) {
    return null;
  }

  // Not signed in? Send the user to sign-in.
  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  // Authenticated users can access these screens.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="profile" />
    </Stack>
  );
}
import { Stack } from 'expo-router';

export default function OnboardingLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        // A stepped flow should read as a sequence: sliding pairs with the
        // interactive back gesture, which a cross-fade cannot express.
        animation: 'slide_from_right',
        gestureEnabled: true,
      }}
    />
  );
}

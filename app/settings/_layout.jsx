import { Stack } from "expo-router";

export default function NewsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "News" }} />
      <Stack.Screen name="account" options={{ title: "account" }} />
      <Stack.Screen name="about" options={{ title: "about" }} />
    </Stack>
  );
}

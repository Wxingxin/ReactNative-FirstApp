
// app/auth/_layout.jsx
import { Stack } from "expo-router";

export default function NewsLayout() {
  return (
    <Stack>
      <Stack.Screen name="login" options={{ title: "News" }} />
      <Stack.Screen name="register" options={{ title: "account" }} />
    </Stack>
  );
}

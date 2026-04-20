import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: "Home" }} />
      <Tabs.Screen name="add" options={{ title: "Add Plant" }} />
      <Tabs.Screen name="ai" options={{ title: "AI Help" }} />
    </Tabs>
  );
}

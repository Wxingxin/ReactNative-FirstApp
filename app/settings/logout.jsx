// app/settings/logout.jsx
import React from "react";
import { View, Button } from "react-native";
import { useAuth } from "../../constants/AuthProvider.js";

import { useRouter } from "expo-router";

export default function SettingsScreen() {
  const { logout } = useAuth(); //从 AuthProvider 获取logout 方法
  const router = useRouter(); //用来跳转页面

  // await logout()：执行注销，清空用户信息。
  // router.replace("/auth/login")：跳转到登录页并替换当前路由，避免用户按返回键回到已登录页面。
  const handleLogout = async () => {
    await logout();
    router.replace("/auth/login"); // 跳回登录页
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 16 }}>
      <Button title="退出登录" onPress={handleLogout} />
    </View>
  );
}

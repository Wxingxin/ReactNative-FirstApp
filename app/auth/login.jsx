// app/auth/login.jsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { account } from "../../lib/appwrite"; // 你自己封装的 Appwrite 实例
import { useRouter } from "expo-router";

export default function Login() {
  const router = useRouter(); // ✅ 获取路由对象
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 调用 account.get() 检查是否已有 活跃会话。
  // 如果已登录 → 提示“已登录”，直接跳转到主页 /。
  const handleLogin = async () => {
    try {
      // 先检查是否已经有活跃会话
      try {
        const currentUser = await account.get();
        if (currentUser) {
          Alert.alert("已登录", "您已经登录了");
          router.replace("/");
          return;
        }
      } catch (error) {
        // 没有活跃会话，继续登录流程
      }

      // 如果没登录→调用createEmailPasswordSession（email，password）创建新会话。
      // 登录成功→弹出提示+跳转主页。
      await account.createEmailPasswordSession(email, password);
      Alert.alert("✅ 登录成功");
      router.replace("/"); // ✅ 跳转到主页
    } catch (error) {
      console.error("❌ 登录失败:", error);
      Alert.alert("登录失败", error.message || "请检查账号或密码");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>登录</Text>
      <TextInput
        style={styles.input}
        placeholder="邮箱"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="密码"
        value={password}
        onChangeText={setPassword}
        secureTextEntry//secureTextEntry 隐藏输入
      />
      <Button title="登录" onPress={handleLogin} />
      <Button title="去注册" onPress={() => router.push("/auth/register")} />
    </View>
  );
}

const styles = StyleSheet.create({
  // 垂直居中，左右留白。
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 24, textAlign: "center", marginBottom: 20 },
  // 有边框，内边距，圆角，输入体验更好。
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});

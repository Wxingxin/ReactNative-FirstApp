// app/auth/register.jsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { account, ID } from "../../lib/appwrite"; // ✅ 要导入 ID
import { useRouter } from "expo-router";

export default function Register() {
  const router = useRouter(); // ✅ 声明 router
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  // account.create：Appwrite SDK 提供的注册方法，参数是：
  // 用户 ID（ID.unique() 自动生成唯一 ID）。
  // - 邮箱。
  // - 密码。
  // - 名字。
  // 注册成功后：
  // - 控制台打印用户信息。
  // - 弹窗提示“注册成功”。
  // - 跳转到登录页 /auth/login。
  // 如果失败（比如邮箱已注册、密码不符合规则），会进入 catch 并提示错误。

  const handleRegister = async () => {
    try {
      // ✅ 正确写法：account.create 需要传 ID
      const response = await account.create(
        ID.unique(), // 用 Appwrite SDK 提供的 ID.unique()
        email,
        password,
        name
      );
      console.log("✅ 注册成功", response);

      Alert.alert("注册成功", "请登录账户");
      router.replace("/auth/login"); // ✅ 跳转到登录页
    } catch (error) {
      console.error("❌ 注册失败:", error);
      Alert.alert("注册失败", error.message || "请检查输入");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>注册</Text>
      <TextInput
        placeholder="名字"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="邮箱"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        style={styles.input}
      />
      <TextInput
        placeholder="密码"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <Button title="注册" onPress={handleRegister} />
      <Button
        title="已有账号？去登录"
        onPress={() => router.push("/auth/login")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});

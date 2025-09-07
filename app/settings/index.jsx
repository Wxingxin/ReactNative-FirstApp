import { View, Text, Switch, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { useAuth } from "../../constants/AuthProvider.js"; // ✅ 引入 useAuth

export default function SettingsScreen() {
  const [isDark, setIsDark] = useState(false); //isDark：是否启用深色模式。
  const [isNotify, setIsNotify] = useState(true); //  isNotify：是否启用通知。
  const router = useRouter();

  const { logout } = useAuth(); // ✅ 获取 logout 方法
  // 退出登录逻辑 + 确认弹窗
  const handleLogout = () => {
    Alert.alert("确认退出", "您确定要退出登录吗？", [
      { text: "取消", style: "cancel" },
      {
        text: "确定",
        style: "destructive",
        onPress: async () => {
          await logout(); // 调用 Appwrite 的 logout
          router.replace("/auth/login"); // 跳转到登录页
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {/* 账号部分 */}
      <Text style={styles.sectionTitle}>账号</Text>
      <TouchableOpacity
        style={styles.item}
        //点击时跳转到 /settings/account 页面。
        onPress={() => router.push("/settings/account")}
      >
        <Text style={styles.itemText}>个人信息</Text>
      </TouchableOpacity>

      {/* 通用设置 */}
      {/* 使用 Switch 控件实现开关效果。 */}
      {/* 绑定状态（isDark / isNotify）。 */}
      {/* 切换时直接更新对应状态。 */}
      <Text style={styles.sectionTitle}>通用</Text>
      <View style={styles.item}>
        <Text style={styles.itemText}>深色模式</Text>
        <Switch value={isDark} onValueChange={setIsDark} />
      </View>
      <View style={styles.item}>
        <Text style={styles.itemText}>通知</Text>
        <Switch value={isNotify} onValueChange={setIsNotify} />
      </View>

      {/* 关于 */}
      <Text style={styles.sectionTitle}>关于</Text>
      <TouchableOpacity
        style={styles.item}
        // 点击“关于应用”跳转到 /settings/about。
        onPress={() => router.push("/settings/about")}
      >
        <Text style={styles.itemText}>关于应用</Text>
      </TouchableOpacity>

      {/* 退出登录 */}
      <TouchableOpacity style={styles.item}  onPress={handleLogout}>
        <Text style={[styles.itemText, { color: "red" }]}>退出登录</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginTop: 20 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  itemText: { fontSize: 15 },
});

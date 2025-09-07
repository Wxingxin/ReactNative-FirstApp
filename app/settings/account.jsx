import React, { useState } from "react";
import {
  View,
  SafeAreaView,
  Text,
  Image,
  TextInput,
  Button,
  StyleSheet,
} from "react-native";

export default function ProfileScreen() {
  const [name, setName] = useState("小明");
  const [bio, setBio] = useState("前端开发爱好者 ✨");
  const [email, setEmail] = useState("xiaoming@example.com");
  const [doing, setDoing] = useState(["js", "css", "html"]);

  const allDoing = doing.toString();

  return (
    <SafeAreaView style={styles.container}>
      {/* 头像 */}
      <TouchableOpacity onPress={()=> alert("更换头像在开发中")}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=3" }}
          style={styles.avatar}
        />
      </TouchableOpacity>

      {/* 昵称 */}
      <Text style={styles.label}>昵称</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      {/* 简介 */}
      <Text style={styles.label}>个人简介</Text>
      <TextInput
        style={styles.input}
        value={bio}
        onChangeText={setBio}
        multiline
      />

      {/* 邮箱 */}
      <Text style={styles.label}>邮箱</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      {/* 你的专业 */}
      <Text style={styles.label}>你的专业技能</Text>
      <TextInput style={styles.input} value={allDoing} />

      {/* 保存按钮 */}
      <View style={styles.button}>
        <Button title="保存信息" onPress={() => alert("信息已保存 ✅")} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f9f9f9",
    marginLeft: 10,
    marginRight: 10,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    alignContent: "center",
    marginLeft: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
    backgroundColor: "#fff",
  },
  button: {
    marginTop: 20,
  },
});

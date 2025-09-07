import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Image,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import axios from "axios";

// 替换为你的API密钥
const API_KEY = "eeac3ea0b03710458a6e4c1cc73ca0c1";

export default function Weather() {
  const [city, setCity] = useState(""); //city
  const [weather, setWeather] = useState(null); //API返回的天气数据(对象)
  const [loading, setLoading] = useState(false); //否正在加载。
  const [message, setMessage] = useState(""); //示信息（错误/输入提醒）

  const getWeather = async () => {
    //1．如果城市名为空→提示"请输入城市名"。
    if (!city) {
      setMessage("请输入城市名");
      return;
    }

    //2.设置 loading = true，清空提示。
    setLoading(true);
    setMessage("");

    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=zh_cn`
      );
      setWeather(res.data); //4.请求成功→setWeather(res.data）。
    } catch (err) {
      setMessage("查询失败，请检查城市名称"); //5．请求失败→setMessage（"查询失败，请检查城市名称"）。
      setWeather(null);
    } finally {
      setLoading(false); //6.finally →停止 loading。
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>天气查询</Text>

      <TextInput
        style={styles.input}
        placeholder="输入城市名"
        value={city}
        onChangeText={setCity}
        returnKeyType="search"
        onSubmitEditing={getWeather} //按回车（onSubmitEditing）或点按钮都能触发getWeather。
      />

      <Button
        title="查询"
        onPress={getWeather} //按回车（onSubmitEditing）或点按钮都能触发getWeather。
        disabled={loading} //如果正在loading→禁用。
        style={styles.button}
      />

      {loading && <Text>加载中...</Text>}
      {message && <Text style={styles.message}>{message}</Text>}

      {/* 城市名（weather.name ）。
      温度（weather.main.temp )。
      天气描述(weather.weather [0].description )。
      天气图标（weather.weather[0].icon )。
      湿度（weather.main.humidity) */}
      {weather && (
        <View style={styles.result}>
          <Text style={styles.city}>{weather.name}</Text>
          <Text>温度: {weather.main.temp}°C</Text>
          <Text>天气: {weather.weather[0].description}</Text>
          <Image
            style={styles.icon}
            source={{
              uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
            }}
          />
          <Text>湿度: {weather.main.humidity}%</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: "80%",
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  result: {
    marginTop: 20,
    alignItems: "center",
  },
  city: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  icon: {
    width: 60,
    height: 60,
    margin: 10,
  },
  message: {
    color: "red",
    marginTop: 10,
  },
  button: {
    width: 20,
    height: 20,
    backgroundColor: "red",
  },
});

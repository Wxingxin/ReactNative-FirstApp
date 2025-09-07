import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import axios from "axios";

const API_KEY = "4c71d0d47e4d1a689610ce7e555eb4a5";//：GNews 提供的密钥
const BASE_URL = "https://gnews.io/api/v4";//接口地址。

const categories = [
  "General",
  "World",
  "Nation",
  "Business",
  "Technology",
  "Entertainment",
  "Sports",
  "Science",
  "Health",
];

export default function App() {
  const [articles, setArticles] = useState([]);//存放新闻数据
  const [loading, setLoading] = useState(false);//是否加载中
  const [category, setCategory] = useState("General");//当前选择的分类

  const fetchNews = async (cat) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `${BASE_URL}/top-headlines?category=${cat.toLowerCase()}&lang=en&max=10&token=${API_KEY}`
      );
      setArticles(res.data.articles || []);
    } catch (err) {
      //请求失败会提示，并清空数据。
      console.warn("新闻获取失败:", err.message);
      setArticles([]);
    } finally {
      setLoading(false);
    }
  };


  //组件挂载时，默认加载一次新闻（General 分类）。
  useEffect(() => {
    fetchNews(category);
  }, []);

  //每一条新闻显示：标题+图片+来源+简介。
  //如果新闻没有图片或简介，就不显示或显示默认提示。
  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.title}</Text>
      {item.image ? (
        <Image
          source={{ uri: item.image }}
          resizeMode="cover"
          style={styles.cardImage}
        />
      ) : null}
      <Text style={styles.source}>{item.source?.name || "未知来源"}</Text>
      <Text style={styles.description}>{item.description || "暂无简介"}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* 分类按钮 */}
      <View style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              category === cat && styles.activeButton,
            ]}
            onPress={() => {
              setCategory(cat);
              fetchNews(cat);
            }}
          >
            <Text
              style={[
                styles.categoryText,
                category === cat && styles.activeText,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* 新闻列表 */}
      {loading ? (
        <ActivityIndicator style={{ marginTop: 20 }} size="large" />
      ) : (
        <FlatList
          data={articles}//数据源。
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}//渲染每条新闻。
          ListEmptyComponent={//没有新闻时提示。
            <Text style={{ textAlign: "center", marginTop: 20 }}>
              暂无新闻，请稍后再试
            </Text>
          }
          contentContainerStyle={{ paddingVertical: 20 }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  categoryRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    padding: 10,
    justifyContent: "center",
  },
  categoryButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    margin: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#aaa",
  },
  activeButton: { backgroundColor: "#007bff", borderColor: "#007bff" },
  categoryText: { fontSize: 14, color: "#333" },
  activeText: { color: "#fff", fontWeight: "bold" },
  card: {
    backgroundColor: "#fafafa",
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 8 },
  cardImage: { width: "100%", height: 200, borderRadius: 8 },
  source: { fontSize: 12, color: "#666", marginTop: 5 },
  description: { fontSize: 14, marginTop: 8, color: "#444" },
});

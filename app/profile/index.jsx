// app/todo.jsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
} from "react-native";

export default function index() {
  const [task, setTask] = useState(""); //task：当前输入框的值。
  const [todos, setTodos] = useState([]); //todos：存储任务对象的数组，每个任务有：

  const addTask = () => {
    // 1. 检查 task 是否非空。
    if (task.trim().length > 0) {
      // 2.  setTodos（[...todos，newTask]）：在数组末尾添加新任务。
      setTodos([
        ...todos,
        // 3.  Date.now().tostring(） 作为唯一id。
        { id: Date.now().toString(), text: task, completed: false },
      ]);
      // 4. setTask(""）：清空输入框。
      setTask("");
    }
  };

  const toggleTask = (id) => {
    // 遍历 todos，找到匹配的任务 id。
    // 用 {...item, completed: !item.completed} 翻转 completed 状态。
    setTodos(
      todos.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTask = (id) => {
    //filter 过滤掉指定 id 的任务。
    setTodos(todos.filter((item) => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>待办列表</Text>

      {/* 输入框和添加按钮 */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="输入待办事项..."
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTask}>
          <Text style={styles.addButtonText}>添加</Text>
        </TouchableOpacity>
      </View>

      {/* 待办列表 */}
      <FlatList
        data={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <TouchableOpacity
              onPress={() => toggleTask(item.id)}
              style={{ flex: 1 }}
            >
              <Text
                style={[
                  styles.todoText,
                  item.completed && {
                    textDecorationLine: "line-through",
                    color: "gray",
                  },
                ]}
              >
                {item.text}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => deleteTask(item.id)}>
              <Text style={styles.deleteText}>删除</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    backgroundColor: "#f8f9fa",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
    backgroundColor: "#fff",
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: "green",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 15,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  todoText: {
    fontSize: 18,
  },
  deleteText: {
    color: "red",
    marginLeft: 10,
    fontWeight: "bold",
  },
});

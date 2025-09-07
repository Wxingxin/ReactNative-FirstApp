// app/providers/AuthProvider.jsx

import React, { createContext, useState, useEffect } from "react";
// have change
import { account } from "../lib/appwrite.js";

// 创建一个上下文对象 AuthContext，用于跨组件共享 用户数据 和 方法。
export const AuthContext = createContext();

// AuthProvider 是 Provider 组件。
const AuthProvider = ({ children }) => {
  // user 用来存储当前登录用户，初始值 null 表示未登录。
  const [user, setUser] = useState(null);

  //   调用 account.get() 获取当前登录用户。
  // 如果成功，更新 user 状态。
  // 如果失败（比如未登录或 session 过期），就设置 user = null。
  useEffect(() => {
    const checkUser = async () => {
      try {
        const currentUser = await account.get();
        setUser(currentUser);
      } catch (error) {
        setUser(null);
      }
    };
    checkUser();
  }, []);

  // 提供 logout 方法：
  // 调用 account.deleteSession('current') 删除当前登录会话（退出登录）。
  // 成功后 setUser(null)，清空用户状态
  const logout = async () => {
    try {
      await account.deleteSession("current");
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  //   定义 Provider 的共享值：
  // user：当前用户。
  // setUser：允许手动更新用户。
  // logout：退出方法。
  const value = {
    user,
    setUser,
    logout,
  };

  //   AuthProvider 返回 AuthContext.Provider，把 user 等状态传给子组件。
  // children 表示包裹的所有子组件都能访问这些状态。
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 添加 useAuth hook
// 内部调用 useContext(AuthContext)，拿到上下文。
// 如果没有在 AuthProvider 内使用，就抛出错误（保证安全性）。
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthProvider;

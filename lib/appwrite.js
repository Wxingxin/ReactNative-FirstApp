// lib/appwrite.js
import { Client, Account, ID } from "appwrite";

// Client：Appwrite 的核心客户端类，用于与 Appwrite 服务器建立连接
// Account：Appwrite 的账户服务类，用于用户注册、登录等身份验证操作
// ID：Appwrite 提供的工具类，用于生成唯一标识符（特别是在创建新用户时）

const client = new Client()
  // setEndpoint()：设置 Appwrite 服务器的地址，通常是你自己部署的 Appwrite 服务器或 Appwrite 云服务地址
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT) // ✅ 确保在 .env 设置
  // setProject()：设置要使用的 Appwrite 项目 ID
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export { ID }; // ✅ 导出 ID 给 register 用

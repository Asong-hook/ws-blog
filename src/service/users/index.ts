import request from "@/utils/axios";
import { UserLoginVO } from "./types";

// 登录
/**
 * 用户登录接口
 * @param data 用户登录信息对象，类型为UserLoginVO
 * @returns 返回一个请求对象，使用POST方法发送到后端登录接口
 */
export const loginApi = (data: UserLoginVO) => {
  return request.post({
    url: "/login", // 登录接口的URL路径
    data, // 传入的用户登录数据
    headers: {
      // 请求头配置
      isEncrypt: false, // 设置为false表示不加密传输
    },
  });
};

export const getUserListApi = () => {
  return request.get({
    url: "/userList", // 登录接口的URL路径
  });
};

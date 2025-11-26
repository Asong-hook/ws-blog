import request from "@/utils/axios";

// 添加图片
export const addImageApi = (data: any) => {
  return request.post({
    url: "/addImages", // 登录接口的URL路径
    data, // 传入的用户登录数据
    headers: {
      // 请求头配置
      isEncrypt: false, // 设置为false表示不加密传输
    },
  });
};

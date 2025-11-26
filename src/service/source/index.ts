import request from "@/utils/axios";

//获取图片列表
export const getImageListApi = (params: any) => {
  return request.get({
    url: "/imageList", // 图片列表接口的URL路径
    params,
  });
};

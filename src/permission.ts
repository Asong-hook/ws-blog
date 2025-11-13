//路由拦截

import router from "@/router";
import { getToken } from "@/utils/auth";

// 路由白名单  不需要验证token的页面
const whiteList = ["/login", "/register"];

router.beforeEach((to, from, next) => {
  //获取token
  const token = getToken();
  if (token) {
    next();
  } else {
    if (whiteList.includes(to.path)) {
      next();
    } else {
      //没有token 重定向到登录页
      next("/login");
    }
  }
});

import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import Layout from "@/components/Layout/Layout.vue";

export const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login/index.vue"),
  },
  {
    path: "/",
    redirect: "/home",
    component: Layout,
    meta: { title: "首页", icon: "HomeFilled" },
    children: [
      {
        path: "home",
        name: "Home",
        component: () => import("@/views/Home/Home.vue"),
        meta: { title: "首页" },
      },
    ],
  },
  {
    path: "/user",
    component: Layout,
    meta: { title: "用户管理", icon: "UserFilled" },
    children: [
      {
        path: "list",
        name: "UserList",
        component: () => import("@/views/user/List.vue"),
        meta: { title: "用户列表" },
      },
    ],
  },
  {
    path: "/personResource",
    component: Layout,
    meta: { title: "个人资源", icon: "Folder" },
    children: [
      {
        path: "imageList",
        name: "imageList",
        component: () => import("@/views/ImageList/index.vue"),
        meta: { title: "图库列表" },
      },
      {
        path: "addImage",
        name: "addImage",
        component: () => import("@/views/ImageList/addImage.vue"),
        meta: { title: "新增图库", hidden: true },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    component: () => import("@/views/Error/404.vue"),
    name: "",
    meta: {
      title: "404",
      hidden: true,
      breadcrumb: false,
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

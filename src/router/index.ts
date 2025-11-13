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
    meta: { title: "首页", icon: "User" },
    children: [
      {
        path: "home",
        name: "Home",
        component: () => import("@/views/Home/Home.vue"),
        meta: { title: "首页", icon: "List" },
      },
    ],
  },
  {
    path: "/user",
    component: Layout,
    meta: { title: "用户管理", icon: "User" },
    children: [
      {
        path: "list",
        name: "UserList",
        component: () => import("@/views/user/List.vue"),
        meta: { title: "用户列表", icon: "List" },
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

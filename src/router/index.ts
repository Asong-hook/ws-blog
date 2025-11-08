import {
  createRouter,
  createWebHistory,
  type RouteRecordRaw,
} from "vue-router";
import Layout from "@/components/Layout/Layout.vue";

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    redirect: "/home",
  },
  {
    path: "/home",
    component: Layout,
    redirect: "/home",
    meta: { title: "首页", icon: "HomeFilled", noChildren: true },
    children: [
      {
        path: "",
        name: "Home",
        component: () => import("@/views/Home/Home.vue"),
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
        component: () => import("@/views/Home/Home.vue"),
        meta: { title: "用户列表", icon: "List" },
      },
      {
        path: "detail",
        name: "UserDetail",
        component: () => import("@/views/Home/Home.vue"),
        meta: { title: "用户详情", icon: "Document" },
      },
    ],
  },
  {
    path: "/about",
    component: Layout,
    meta: { title: "关于我们", icon: "InfoFilled" },
    children: [
      {
        path: "",
        name: "About",
        component: () => import("@/views/Home/Home.vue"),
        meta: { title: "关于我们", icon: "InfoFilled" },
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;

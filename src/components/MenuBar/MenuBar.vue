<template>
  <el-menu
    :default-active="activeMenu"
    class="el-menu-container"
    background-color="#001529"
    text-color="#fff"
    active-text-color="#409EFF"
    router
  >
    <template v-for="item in menuRoutes" :key="item.path">
      <menu-item :item="item" />
    </template>
  </el-menu>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import { routes } from "@/router";
import MenuItem from "./MenuItem.vue";

const route = useRoute();

const activeMenu = computed(() => route.path);

// 过滤掉没有 meta.title 的路由
const menuRoutes = computed(() =>
  routes.filter((r) => !r.meta?.hidden && r.meta?.title)
);
console.log("菜单路由：", menuRoutes.value);
</script>

<style scoped lang="less">
.el-menu-container {
  height: 100%;
  border-right: none;
}
</style>

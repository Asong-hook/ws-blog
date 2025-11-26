<template>
  <!-- 有子菜单的情况 -->
  <el-sub-menu v-if="hasChildren" :index="fullPath">
    <template #title>
      <el-icon v-if="item.meta?.icon">
        <component :is="item.meta.icon" />
      </el-icon>
      <span>{{ item.meta?.title }}</span>
    </template>

    <menu-item
      v-for="child in filteredChildren"
      :key="child.path"
      :item="child"
      :parent-path="fullPath"
    />
  </el-sub-menu>

  <!-- 没有子菜单的情况 -->
  <el-menu-item v-else :index="fullPath">
    <el-icon v-if="item.meta?.icon">
      <component :is="item.meta.icon" />
    </el-icon>
    <span>{{ item.meta?.title }}</span>
  </el-menu-item>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { RouteRecordRaw } from "vue-router";

const props = defineProps<{
  item: RouteRecordRaw;
  parentPath?: string;
}>();

const fullPath = computed(() => {
  if (props.parentPath) {
    return `${props.parentPath}/${props.item.path}`.replace(/\/+/g, "/");
  }
  return props.item.path;
});

// ✅ 过滤隐藏的子路由
const filteredChildren = computed(
  () => props.item.children?.filter((child) => !child.meta?.hidden) || []
);

const hasChildren = computed(
  () => filteredChildren.value.length > 0 && !props.item.meta?.noChildren
);
</script>

<template>
  <!-- 有子菜单的情况 -->
  <el-sub-menu v-if="hasChildren" :index="item.path">
    <template #title>
      <el-icon v-if="item.meta?.icon">
        <component :is="item.meta.icon" />
      </el-icon>
      <span>{{ item.meta?.title }}</span>
    </template>

    <menu-item v-for="child in item.children" :key="child.path" :item="child" />
  </el-sub-menu>

  <!-- 没有子菜单的情况 -->
  <el-menu-item v-else :index="item.path">
    <el-icon v-if="item.meta?.icon">
      <component :is="item.meta.icon" />
    </el-icon>
    <span>{{ item.meta?.title }}</span>
  </el-menu-item>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { RouteRecordRaw } from "vue-router";

const props = defineProps<{ item: RouteRecordRaw }>();

const hasChildren = computed(
  () =>
    props.item.children &&
    props.item.children.length > 0 &&
    !props.item.meta?.noChildren
);
</script>

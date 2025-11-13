<template>
  <div class="layout-container">
    <HeadBar />
    <div class="layout-container-content">
      <div class="left">
        <MenuBar />
      </div>
      <router-view />
    </div>
  </div>
</template>

<script setup>
import HeadBar from "@/components/HeadBar/HeadBar.vue";
import MenuBar from "../MenuBar/MenuBar.vue";
</script>

<style scoped lang="less">
.layout-container {
  height: 100vh;
  &-content {
    padding-top: 60px;
    height: calc(100vh - 60px);
    display: flex;
    .left {
      width: 200px;
      background-color: @bg-color-l;
    }
  }
}
</style>

<template>
  <div class="head-bar">
    <div class="head-bar-left">
      <span>ws后台管理</span>
    </div>
    <div class="head-bar-right">
      <el-space :size="20">
        <el-badge :value="12" class="item">
          <el-icon :size="20"><ChatDotSquare /></el-icon>
        </el-badge>
        <el-avatar
          shape="circle"
          :size="40"
          src="https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg"
        />
      </el-space>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style lang="less" scoped>
.head-bar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 64px;
  background-color: @bg-color-l;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;

  &-left {
    padding-left: 24px;
  }
  &-right {
    padding-right: 24px;
  }
}
</style>

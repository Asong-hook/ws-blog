<template>
  <div><UploadImg /></div>
</template>

<script setup lang="ts">
import UploadImg from "@/components/UploadImgs/index.vue";
import { getUserListApi } from "@/service/users";
import { onMounted } from "vue";

onMounted(() => {
  console.log("home mounted");
  getUserListApi().then((res) => {
    console.log(res);
  });
});
</script>

<style scoped></style>

<script setup lang="ts">
import { getUserListApi } from "@/service/users";
import { onMounted } from "vue";

onMounted(() => {
  console.log("home mounted");
  getUserListApi().then((res) => {
    console.log(res);
  });
});
</script>

<template>
  <div>home</div>
</template>

<style scoped></style>

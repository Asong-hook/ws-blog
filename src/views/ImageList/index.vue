<template>
  <div>
    <div class="head_box">
      <div class="head_box_title">图库列表</div>
      <el-button type="primary" @click="gotoUploadImg">上传</el-button>
    </div>

    <!-- 操作栏 -->
    <el-card shadow="hover" style="border-radius: var(--Radius-Radius-m, 8px)">
      <div style="display: flex; gap: 16px">
        <div v-for="tag in tagList" :key="tag.key" class="opt_item">
          <span>{{ tag.label }}</span>
          <span style="margin-left: 5px">{{ tag.num }}</span>
        </div>
      </div>
    </el-card>
    <el-card
      shadow="hover"
      style="border-radius: var(--Radius-Radius-m, 8px); margin-top: 16px"
    >
      <div class="content">
        <div v-for="(imgItem, itemIndex) in list" :key="imgItem.id">
          <el-image
            style="width: 200px; height: 200px; border-radius: 4px"
            :src="imgItem.url"
            fit="cover"
            :preview-src-list="srcList"
            :initial-index="itemIndex"
          />
        </div>
      </div>
      <el-pagination
        style="display: flex; justify-content: flex-end"
        background
        layout=" prev, pager, next"
        :total="total"
        v-model:current-page="queryParams.pageNo"
      />
    </el-card>
  </div>
</template>

<script lang="ts" setup>
import { getImageListApi } from "@/service/source";
import { onMounted, reactive, ref, watch } from "vue";
import { useRouter } from "vue-router";

// import { Search } from "@element-plus/icons-vue";

const router = useRouter(); // 路由对象
const loading = ref(false);
const total = ref(0);
const list = ref<any[]>([]);
const srcList = ref<string[]>([]); // 预览图片列表

const queryParams = reactive({
  pageNo: 1,
  pageSize: 10,
  classify: 1, //图片类型
});

const tagList = reactive([
  {
    label: "全部",
    key: "all",
    num: 400,
  },
  {
    label: "未分组",
    key: "noGroup",
    num: 100,
  },
]);

/** 搜索按钮操作 */
const handleQuery = () => {
  queryParams.pageNo = 1;
  getList();
};

/** 查询列表 */
const getList = async () => {
  loading.value = true;
  try {
    const data = await getImageListApi({ ...queryParams });
    list.value = data.rows;
    total.value = data.total;
    srcList.value = data.rows.map((item: any) => item.url);
  } finally {
    loading.value = false;
  }
};

//跳转到上传图片页面
const gotoUploadImg = () => {
  router.push({ path: "/personResource/addImage" });
};

// ✅ 监听页码变化
watch(
  () => queryParams.pageNo,
  () => {
    getList();
  }
);

//初始化
onMounted(() => {
  getList();
});
</script>

<style scoped lang="less">
.head_box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  &_title {
    color: #1e2025;
    font-family: "PingFang SC";
    font-size: 24px;
    font-style: normal;
    font-weight: 500;
    line-height: 36px;
  }
}
.opt_item {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  height: 32px;
  border-radius: 20px;
  background: #f6f6f8;
  color: #1e2025;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    background: var(--Blue-Blue_1, #2b5aed14);
    font-weight: 500;
    color: #2b5aed;
  }
}
.content {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  height: calc(100vh - 300px);
  margin-bottom: 5px;
  overflow-y: auto;
  align-content: flex-start;
}
</style>

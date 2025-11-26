<template>
  <el-upload
    :http-request="uploadFile"
    name="file"
    multiple
    :limit="9"
    :accept="fileType.join(',')"
    :on-remove="handleRemove"
    :on-success="handleSuccess"
    list-type="picture-card"
    :file-list="fileList"
  >
    <el-icon><Plus /></el-icon>
  </el-upload>
</template>

<script lang="ts" setup>
import { ref, watch } from "vue";
import axios from "axios";
import { Plus } from "@element-plus/icons-vue";
import { ElMessage, UploadProps, UploadRequestOptions } from "element-plus";
import { getToken } from "@/utils/auth";

const props = defineProps({
  modelValue: { type: Array, default: () => [] }, // fileId
  limit: { type: Number, default: 9 },
  fileType: {
    type: Array,
    default: () => ["image/jpeg", "image/png", "image/gif"],
    validator: (value: string) => {
      const validTypes = ["image/jpeg", "image/png", "image/gif"];
      return (
        Array.isArray(value) && value.every((type) => validTypes.includes(type))
      );
    },
  }, // 图片类型限制 ==> 非必传（默认为 ["image/jpeg", "image/png", "image/gif"]）
});

const emit = defineEmits(["update:modelValue"]);

const fileList = ref<
  { name: string; url: string; fileId: string; uid: number }[]
>([]); // 上传的文件列表

watch(
  () => props.modelValue,
  (val) => {
    if (!Array.isArray(val) || val.length === 0) {
      fileList.value = [];
    } else {
    }
  },
  { immediate: true }
);

const uploadFile = async (item: UploadRequestOptions) => {
  const formData = new FormData();
  formData.append("file", item.file);

  const res = await axios.post("http://localhost:3000/file/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: "Bearer " + getToken(),
    },
  });

  const { fileId, url } = res.data;

  // push 到 UI
  fileList.value.push({
    uid: item.file.uid,
    name: item.file.name,
    url,
    fileId,
  });

  // 更新父组件数据
  emit(
    "update:modelValue",
    fileList.value.map((f) => f.fileId)
  );
};

const handleRemove = (file: any) => {
  fileList.value = fileList.value.filter((f) => f.uid !== file.uid);

  emit(
    "update:modelValue",
    fileList.value.map((f) => f.fileId)
  );
};

const handleSuccess: UploadProps["onSuccess"] = (res: any): void => {
  ElMessage({
    message: "上传成功",
    type: "success",
    grouping: true,
  });
};
</script>

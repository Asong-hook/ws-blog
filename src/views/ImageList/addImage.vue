<template>
  <div>
    <div class="page_header">图片上传</div>
    <el-form :model="form" :rules="formRules" ref="formRef">
      <el-col :span="6">
        <el-form-item label="图片标题" prop="file_name">
          <el-input v-model="form.file_name" placeholder="请输入图片名称" />
        </el-form-item>
      </el-col>
      <el-col :span="6">
        <el-form-item label="图片">
          <upload-imgs v-model="form.id" :limit="1" />
        </el-form-item>
      </el-col>
      <el-form-item>
        <el-button type="primary" @click="onSubmit">创建</el-button>
        <el-button>取消</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from "vue";
import UploadImgs from "@/components/UploadImgs/index.vue";
import { addImageApi } from "@/service/users/source";
import { ElMessage } from "element-plus";

const formRef = ref(); // 表单 Ref

const formRules = reactive({
  file_name: [{ required: true, message: "请输入图片名称", trigger: "blur" }],
});

const form = reactive({
  file_name: "",
  id: [] as string[],
});

const onSubmit = async () => {
  //校验表单
  const valid = await formRef.value.validate();
  if (!valid) return;
  if (form.id?.length === 0) {
    ElMessage.error("请上传图片");
    return;
  }
  //提交表单
  try {
    await addImageApi({
      file_name: form.file_name,
      ids: form.id,
    });
    ElMessage.success("保存成功");
    form.file_name = "";
    form.id = [];
  } catch (error) {
    ElMessage.error("保存失败");
  }
};
</script>

<template>
  <div class="login_box">
    <div class="login_form">
      <el-form
        :model="form"
        label-width="auto"
        :rules="rules"
        ref="ruleFormRef"
        style="width: 260px"
      >
        <el-form-item prop="name">
          <el-input
            v-model="form.name"
            placeholder="请输入用户名"
            size="large"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            size="large"
            v-model="form.password"
            type="password"
            autocomplete="off"
            placeholder="请输入密码"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            :loading="isLoading"
            @click="loginFun(ruleFormRef)"
            style="width: 100%"
            type="primary"
            >登录</el-button
          >
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { loginApi } from "@/service/users";
import { setToken } from "@/utils/auth";
import { FormInstance, FormRules, ElMessage } from "element-plus";
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

interface RuleForm {
  name: string;
  password: string;
  mail: string;
}
const isLoading = ref(false);
const form = reactive({
  name: "",
  password: "",
  mail: "",
});
const ruleFormRef = ref<FormInstance>();

const rules = reactive<FormRules<RuleForm>>({
  name: [
    { required: true, message: "请输入用户名", trigger: "blur" },
    { min: 3, max: 15, message: "用户名3到15个字之间", trigger: "blur" },
  ],
  mail: [
    { required: true, message: "请输入邮箱地址", trigger: "blur" },
    {
      type: "email",
      message: "请输入正确的邮箱地址",
      trigger: ["blur", "change"],
    },
  ],
  password: [
    { required: true, message: "请输入密码", trigger: "blur" },
    {
      min: 6,
      max: 20,
      message: "密码长度在6到20个字符之间",
      trigger: "blur",
    },
  ],
});

const loginFun = async (formEl: FormInstance | undefined) => {
  if (!formEl) return;
  await formEl.validate(async (valid, fields) => {
    if (valid) {
      console.log("submit!");
      const res = await loginApi({
        name: form.name,
        password: form.password,
        mail: form.mail,
      });
      console.log(res);
      setToken(res.token);
      ElMessage.success("登录成功");
      router.push({ path: "/" });
    }
  });
};
</script>

<style scoped lang="less">
.login_box {
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  .login_form {
    width: 400px;
    height: 300px;
    background-color: #fff;
    border-radius: 10px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
    padding: 16px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>

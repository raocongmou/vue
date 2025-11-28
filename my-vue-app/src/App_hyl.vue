<template>
  <div>
    <el-button @click="handleLogin" type="primary" size="large" style="width: 100%"
      >登 录</el-button
    >
    <OASetting v-if="visiable" :visiable="visiable" />
  </div>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { Avatar, Lock, Monitor, Setting } from '@element-plus/icons-vue'
import OASetting from './dialog.vue'
import { ElMessageBox } from 'element-plus'

const visiable = ref(false)
const handleLogin = () => {
  visiable.value = true
}
</script>

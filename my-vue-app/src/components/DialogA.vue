<script setup lang="ts">
import { ref } from 'vue'
import { ElDialog } from 'element-plus';

const showDialog = ref(false)

const show = () => {
  showDialog.value = true
}
const hide = () => {
  showDialog.value = false
}

defineExpose({ show, hide })
</script>

<template>
  <ElDialog
    title="弹窗 A"
    v-model="showDialog"
  >
    <div>这是弹窗 A 的内容</div>
  </ElDialog>
</template>
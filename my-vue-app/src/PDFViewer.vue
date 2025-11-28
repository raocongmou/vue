<template>
  <PDFDialog ref="pdfDialogRef" />
  <el-button type="primary" @click="handleClick">打开文件</el-button>
</template>

<script setup>
  import { ref } from "vue";
  import PDFDialog from '@/views/PDFDialog/index.vue'

  const showDialog = ref(false)
  const pdfDialogRef = ref()
  const handleClick = () => {
    pdfDialogRef.value.show()
  }

</script>

<template>
  <el-dialog
    v-if="showDialog"
    append-to-body
    v-model="showDialog"
    destroy-on-close
    :close-on-click-modal="false"
  >
    <PdfApp style="height: 90vh" pdf="/sample.pdf"></PdfApp>
  </el-dialog>
</template>

<script setup>
  import { ref } from "vue";
  import PdfApp from "vue3-pdf-app";
  import "vue3-pdf-app/dist/icons/main.css";

  const showDialog = ref(false)
  const show = () => {
    showDialog.value = true
  }
  const hide = () => {
    showDialog.value = false
  }

  defineExpose({ hide, show })
</script>
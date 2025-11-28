<template v-if="visiable">
  <el-dialog 
    append-to-body 
    :close-on-click-modal="false" 
    v-model="visiable" 
    destroy-on-close 
  >
    <div>
      当前计数:<el-input v-model="value" />
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="visiable = false">取消</el-button>
        <el-button type="primary" @click="visiable = false"> 确定 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { ElDialog } from 'element-plus'

const props = defineProps({
  visiable: Boolean,
})

const value = ref(0)

onMounted(() => {
  console.log('hyl')
})

defineExpose({
  show,
  hide
})

</script>


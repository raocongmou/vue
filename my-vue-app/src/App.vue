<template>
  <el-table :data="tableData" border style="width: 100%">
    <el-table-column
        type="index"
        label="序号"
        fixed="left"
        width="80px"
        align="center"
      />
    <el-table-column
      v-for="(col, index) in columns"
      :key="col.prop"
      :prop="col.prop"
      :label="col.label"
      align="center"
    >
      <template #header>
        <div class="drag-handle">{{ col.label }}</div>
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup>
import { reactive, onMounted, nextTick } from 'vue'
import Sortable from 'sortablejs'

const tableData = reactive([
  { id: 1, name: '李四', gender: '男', age: 20 },
  { id: 2, name: '王五', gender: '未知', age: 18 },
  { id: 3, name: '张三', gender: '男', age: 22 }
])

const columns = reactive([
  { label: '姓名', prop: 'name' },
  { label: '性别', prop: 'gender' },
  { label: '年龄', prop: 'age' }
])

onMounted(() => {
  nextTick(() => {
    const headerTr = document.querySelector('.el-table__header-wrapper tr')
    Sortable.create(headerTr, {
      animation: 150,
      draggable: 'th',
      handle: '.drag-handle',
      forceFallback: true, // ✅ 关键，避免浏览器阻止文本选中
      onEnd(evt) {
        const moved = columns.splice(evt.oldIndex, 1)[0]
        columns.splice(evt.newIndex, 0, moved)
      }
    })
  })
})
</script>

<style scoped>
.drag-handle {
  display: inline-block;
  padding: 0 8px;
  cursor: move;
  user-select: none; /* 手柄不可选 */
}
.el-table td {
  user-select: text; /* 单元格文本可选 */
}
</style>

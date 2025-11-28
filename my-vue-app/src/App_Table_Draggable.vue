<template>
  <div class='container'>
    <div class="dragbox">
      <el-table row-key="id" :data="tableData" :border="true">
        <el-table-column
          v-for="item in columnList"
          :key="item.prop"
          :prop="item.prop"
          :label="item.label"
          sortable
        />
      </el-table>
    </div>
  </div>
  </template>
  <script setup lang='ts'>
  import Sortable from "sortablejs"
  import { ref, onMounted } from 'vue'
  const tableData = ref([
    {id: 1, name: '纸巾', type: '百货', price: 30},
    {id: 2, name: '抽纸', type: '百货', price: 18},
    {id: 3, name: '水杯', type: '百货', price: 50},
  ])
  const columnList = ref([
    {label: '名称', prop: 'name' },
    {label: '类型', prop: 'type' },
    {label: '价格', prop: 'price' },
  ])
  onMounted(() => {
    // 页面加载完成执行拖拽函数
    rowDrop()
    columnDrop()
  })
  // 行拖拽
  const rowDrop = () => {
    const tbody = document.querySelector('.dragbox .el-table__body-wrapper tbody');
    Sortable.create(tbody, {
      draggable: ".dragbox .el-table__row",
      onEnd(evt: any) {
        const currRow = tableData.value.splice(evt.oldIndex, 1)[0];
        tableData.value.splice(evt.newIndex, 0, currRow);
      }
    });
  }
  // 列拖拽
  const columnDrop = () => {
    const tr = document.querySelector('.dragbox .el-table__header-wrapper tr');
    Sortable.create(tr, {
      animation: 150,
      delay: 0,
      onEnd: (evt: any) => {
        const oldItem = columnList.value[evt.oldIndex];
        columnList.value.splice(evt.oldIndex, 1);
        columnList.value.splice(evt.newIndex, 0, oldItem);
        console.log(columnList.value);
      }
    });
  }
  </script>
  <style lang='scss' scoped>
  .container {
    height: 100vh;
    .dragbox {
      height: 100%;
    }
  }
  </style>
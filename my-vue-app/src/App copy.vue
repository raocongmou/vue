<template>
  <div>
    <Child />
    <el-button type="primary" @click="handleClick">改变主题</el-button>
  </div>
</template>

<script setup lang="ts">
import Child from './views/child.vue'
import { provide, ref } from 'vue'
let title = ref('Hello World')


const handleClick = () => {
  title.value = 'Hello World 2'
}
provide('title', title)
</script>
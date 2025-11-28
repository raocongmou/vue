<template>
  <div>
    <span>{{getSize(10245)}}{{getTitle}}</span>
  </div>
</template>

<script setup>
  import { getSize } from './test/getSize'
  import { computed, ref, onBeforeMount } from 'vue'

  const pro = ref('')

  onBeforeMount(() => {
    pro.value = new Promise((resolve) => {
      resolve('aaa')
    })
  })

  const getTitle = computed(() => {
    return pro.value.then(res => {
      return res
    })
  })

</script>
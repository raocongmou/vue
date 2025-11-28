<template>
  <div>
    <span v-if="show">8888</span>
    <button @click="$emit('change', !show)">关闭</button>
    <!-- <button @click="$emit('input', !value)">关闭</button> -->
  </div>
</template>

<script>
  export default {
    name: 'vModelSon',
    model: {
      prop: 'show',
      event: 'change'
    },
    props: {
      show: {
        type: Boolean,
        default: false
      }
    }
  }
</script>
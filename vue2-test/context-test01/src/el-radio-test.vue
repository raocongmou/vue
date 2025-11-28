<template>
  <el-radio-group v-model="radio">
    <template v-for="option in options">
      <el-radio :label="option.value">{{ option.label }}</el-radio>
    </template>
  </el-radio-group>
</template>

<script>
  export default {
    data() {
      return {
        radio: 3,
        options: [
          {label: 'Option A', value: 3},
          {label: 'Option B', value: 6},
          {label: 'Option C', value: 9}
        ]
      }
    }
  }
</script>
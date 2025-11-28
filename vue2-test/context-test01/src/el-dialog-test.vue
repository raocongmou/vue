<template>
  <div>
    <el-button @click="handleClick" type="primary">打开弹窗</el-button>
    <el-dialog-use ref="dialogRef" @handleConfirm="handleConfirm"/>
  </div>
</template>

<script>
  import ElDialogUse from './components/el-dialog-use.vue';

  export default {
    name: 'ELDialogTest',
    components: {ElDialogUse},
    methods: {
      handleClick() {
        this.$nextTick(_ => {
          this.$refs.dialogRef.showDialog(true)
        })
      },
      handleConfirm(bool) {
        this.$nextTick(_ => {
          this.$refs.dialogRef.showDialog(bool)
        })
      }
    }
  }
</script>
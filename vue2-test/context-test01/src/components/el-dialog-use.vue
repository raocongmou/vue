<template>
  <el-dialog
    title="提示"
    :visible.sync="dialogVisible"
    v-if="dialogVisible"
    width="30%"
    >
    <span>这是一段信息</span>
    <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="handleConfirm">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
  export default {
    name: 'ElDialogUse',
    data() {
      return {
        dialogVisible: false
      }
    },
    methods: {
      showDialog(bool) {
        if(bool) {
          this.dialogVisible = true
        } else {
          this.dialogVisible = false
        }
      },
      handleConfirm() {
        this.$emit('handleConfirm', false)
      }
    }
  }
</script>
<template>
    <el-container>
        <el-aside width="200px">Aside</el-aside>
        <el-container>
            <el-header>Header</el-header>
            <el-main>Main</el-main>
        </el-container>
    </el-container>
</template>

<script lang="ts">
    import { defineComponent } from "vue";
    export default defineComponent({
        name: "Layout"
    })
</script>

<style scoped lang="scss">
.el-container {
  .el-aside {
    background-color: aquamarine;
    height: 100vh;
  }
  .el-header {
    background-color: #fff;
  }

  .el-main {
    background-color: #eee;
  }
}

</style>
<template>
  <el-dialog
    title="提示"
    :visible.sync="dialogVisible"
    width="50%"
    append-to-body
    destroy-on-close
    custom-class="dialog-bg"
    :modal="false"
  >
  <template>
    <el-table
      :data="tableData"
      :border="false"
      :row-class-name="tableRowClassName"
      size="small"
      style="width: 100%">
      <el-table-column
        prop="date"
        label="日期"
        align="center"
        width="180">
      </el-table-column>
      <el-table-column
        prop="name"
        label="姓名"
        align="center"
        width="180">
      </el-table-column>
      <el-table-column
        prop="address"
        align="center"
        label="地址">
      </el-table-column>
    </el-table>
  </template>
    <!-- <span slot="footer" class="dialog-footer">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="dialogVisible = false">确 定</el-button>
    </span> -->
  </el-dialog>
</template>

<script>
  export default {
    name: 'Etable',
    data() {
      return {
        dialogVisible: false,
        tableData: [{
          date: '2016-05-02',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1518 弄'
        }, {
          date: '2016-05-04',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1517 弄'
        }, {
          date: '2016-05-01',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1519 弄'
        }, {
          date: '2016-05-03',
          name: '王小虎',
          address: '上海市普陀区金沙江路 1516 弄'
        }]
      }
    },
    methods: {
      showDialog(params) {
        this.dialogVisible = true
        console.log('params', params);
      },
      tableRowClassName({row, rowIndex}) {
        if(rowIndex % 2 === 0) {
          return 'warning-row';
        }
        return '';
      }
    }
  }
</script>

<style lang="scss" scoped>
  ::v-deep {
    .dialog-bg {
      background-color: #1860cc;
      opacity: 0.9;
    }
    
    
  }
  ::v-deep .el-table__row{
    background-color: #1860cc;
  }
  ::v-deep.el-table {
    thead {
      background-color: #1860cc;
      tr {
        background-color: #1860cc;
        th {
          background-color: #1860cc;
          .cell {
            background-color: #1860cc;
          }
        }
      }
    }
  }
  ::v-deep.el-table--enable-row-hover .el-table__body tr:hover > td.el-table__cell {
    background-color: #409eff;
  }

  ::v-deep.el-table th.el-table__cell.is-leaf,::v-deep.el-table td.el-table__cell {
    border: none !important;
  }
  ::v-deep.el-table::before {
    height: 0;
  }

  ::v-deep {
    .el-dialog__title {
      color: #fff;
    }
    .el-dialog__headerbtn .el-dialog__close {
      color: #fff;
    }
    .el-dialog__body {
      padding: 5px 0px;
    }
  }
  
</style>

<style>
  .el-table .warning-row {
    background: #409eff;
  }

  /* .el-table .success-row {
    background: #f0f9eb;
  } */
  
  .el-table thead tr th .cell {
    color: #ddd;
  }
  .el-table .cell {
    color: #fff;
  }
  
</style>
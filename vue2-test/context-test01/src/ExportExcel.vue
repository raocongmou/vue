<template>
  <div>
    <div>
      <el-button @click="handleDownloadExcel">导出</el-button>
    </div>
    <el-button plain size="mini" @click="handleDownloadExcel">导出测试</el-button>
    <el-table :data="tableData" style="width: 100%" id="table">
      <el-table-column prop="date" label="日期" width="150"> </el-table-column>
      <el-table-column label="配送信息">
        <el-table-column prop="name" label="姓名" width="120"> </el-table-column>
        <el-table-column label="地址">
          <el-table-column prop="province" label="省份" width="120"> </el-table-column>
          <el-table-column prop="city" label="市区" width="120"> </el-table-column>
          <el-table-column prop="address" label="地址" width="300"> </el-table-column>
          <el-table-column prop="zip" label="邮编" width="120"> </el-table-column>
        </el-table-column>
      </el-table-column>
    </el-table>
    <el-table :data="tableData1" border style="width: 100%" id="table1">
      <el-table-column fixed prop="date" label="日期" width="150"> </el-table-column>
      <el-table-column prop="name" label="姓名" width="120"> </el-table-column>
      <el-table-column prop="province" label="省份" width="120"> </el-table-column>
      <el-table-column prop="city" label="市区" width="120"> </el-table-column>
      <el-table-column prop="address" label="地址" width="300"> </el-table-column>
      <el-table-column prop="zip" label="邮编" width="120"> </el-table-column>
      <el-table-column fixed="right" label="操作" width="100">
        <template slot-scope="scope">
          <el-button type="text" size="small">查看</el-button>
          <el-button type="text" size="small">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
  import excel_export from './export'
  export default {
    data() {
      return {
        sheetData: [
          {
            sheetName: 'sheet11',
            element: 'table',
            delCols: []
          },
          {
            sheetName: 'sheet22',
            element: 'table1',
            delCols: [0, 6] // 要删除的列
          }
        ],
        tableData: [
          {
            date: '2016-05-03',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-02',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-05',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-01',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-08',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-06',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-07',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          }
        ],
        tableData1: [
          {
            date: '2016-05-02',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1518 弄',
            zip: 200333
          },
          {
            date: '2016-05-04',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1517 弄',
            zip: 200333
          },
          {
            date: '2016-05-01',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1519 弄',
            zip: 200333
          },
          {
            date: '2016-05-03',
            name: '王小虎',
            province: '上海',
            city: '普陀区',
            address: '上海市普陀区金沙江路 1516 弄',
            zip: 200333
          }
        ]
      }
    },
    methods: {
      handleDownloadExcel() {
        excel_export({ sheetData: this.sheetData, exportType: 'table' })
      }
    },
    created() {
      this.sheetData = [
        {
          tHeader: ['Id', 'Title', 'Author', 'Readings', 'Date'], // sheet表一头部
          filterVal: ['id', 'title', 'author', 'pageviews', 'display_time'], // 表一的数据字段
          data: this.list, // 表一的整体json数据
          merge: ['A1:A2', 'B1:E1'], // 表头合并
          multiHeader: ['序号', '信息'], // 合并表头的数据
          sheetName: 'sheet11', // 表一的sheet名字
          sum: ['合计', '', '', 14084, ''] //表尾合计
        },
        {
          tHeader: ['序号', '标题', '作者', '服务'],
          filterVal: ['id', 'title', 'author', 'reviewer'],
          data: this.list,
          merge: ['A1:A2', 'B1:C1'],
          multiHeader: ['序号', '其他'],
          sheetName: 'sheet22'
        },
        {
          tHeader: ['序号', '名字', '描述'],
          filterVal: ['userId', 'userName', 'userDescription'],
          data: this.rolesList,
          merge: [],
          multiHeader: [],
          sheetName: 'sheet33'
        }
      ]
    }
  }
</script>
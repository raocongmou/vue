<template>
  <el-dialog title="市场看板" :visible.sync="dialogVisible" width="88%" append-to-body destroy-on-close
    custom-class="dialog-bg" :modal="false">
    <template>
      <div class="main-container">
        <!-- 左 -->
        <div class="left">
          <div class="left-item">
            <p class="text" style="text-align: center;">
              市场订单个数
            </p>
            <dv-digital-flop :config="leftData1Config" />
          </div>
          <div class="left-item">
            <p class="text" style="text-align: center;">
              产品和服务评审个数
            </p>
            <dv-digital-flop :config="leftData2Config" />
          </div>
          <div class="left-item">
            <p class="text" style="text-align: center;">
              首次评审个数
            </p>
            <dv-digital-flop :config="leftData3Config" />
          </div>
          <div class="left-item">
            <p class="text" style="text-align: center;">
              二次评审个数
            </p>
            <dv-digital-flop :config="leftData4Config" />
          </div>
          <div class="left-item">
            <p class="text" style="text-align: center;">
              进款合同个数
            </p>
            <dv-digital-flop :config="leftData5Config" />
          </div>
          <div class="left-item">
            <p class="text" style="text-align: center;">
              进款合同总金额
            </p>
            <dv-digital-flop :config="leftData6Config" />
          </div>
          <div class="left-item">
            <p class="text" style="text-align: center;">
              委托单位总数
            </p>
            <dv-digital-flop :config="leftData7Config" />
          </div>
        </div>
        <!-- 中 -->
        <div class="center">
          <div class="center-item1">
            <el-form label-position="top" label-width="80px" :model="centerForm">
              <el-form-item label="按委托单位筛选">
                <el-select style="width:60%" v-model="centerForm.option1" filterable placeholder="请选择" size="mini">
                  <el-option v-for="item in centerOption1" :key="item.customer_id" :label="item.customer_name"
                    :value="item.customer_id">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <el-form label-position="top" label-width="80px" :model="centerForm">
              <el-form-item label="按进款合同编号筛选">
                <el-select style="width:60%" v-model="centerForm.option2" filterable placeholder="请选择" size="mini">
                  <el-option v-for="item in centerOption2" :key="item" :label="item" :value="item">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <el-form label-position="top" label-width="80px" :model="centerForm">
              <el-form-item label="按合同类别筛选">
                <el-select style="width:60%" v-model="centerForm.option3" filterable placeholder="请选择" size="mini">
                  <el-option v-for="item in centerOption3" :key="item" :label="item" :value="item">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <el-form label-position="top" label-width="80px" :model="centerForm">
              <el-form-item label="按产品名称筛选">
                <el-select style="width:60%" v-model="centerForm.option4" filterable placeholder="请选择" size="mini">
                  <el-option v-for="item in centerOption4" :key="item" :label="item" :value="item">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <el-form label-position="top" label-width="80px" :model="centerForm">
              <el-form-item label="按竞争类型筛选">
                <el-select style="width:60%" v-model="centerForm.option5" filterable placeholder="请选择" size="mini">
                  <el-option v-for="item in centerOption5" :key="item" :label="item" :value="item">
                  </el-option>
                </el-select>
              </el-form-item>
            </el-form>
            <el-form label-position="top" label-width="80px" :model="centerForm">
              <el-form-item label="按签订日期筛选">
                <el-date-picker style="width:60%" v-model="centerForm.option6" size="mini" type="date">
                </el-date-picker>
              </el-form-item>
            </el-form>
          </div>
          <div class="center-item2">
            <!-- 柱状图 -->
            <Echart :options="rightConfig3" id="right-3" height="100%" @echartsClick="echartsClick" />
          </div>
        </div>
        <!-- 右 -->
        <div class="right">
          <div class="right-item">
            <!-- 柱状图 -->
            <Echart :options="rightConfig1" id="right-1" height="100%" @echartsClick="echartsClick" />
          </div>
          <div class="right-item">
            <!-- 柱状图 -->
            <Echart :options="rightConfig2" id="right-2" height="100%" @echartsClick="echartsClick" />
          </div>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script>
import { GetLeftData, GetOption1, GetOption2, GetOption3, GetOption4, GetOption5, GetRightData } from '@/api/group_1'
export default {
  name: 'Pageone',
  data() {
    return {
      dialogVisible: false,
      //年份
      year: '',
      //左
      leftData: {
        data_1: 1000,
        data_2: 1000,
        data_3: 1000,
        data_4: 1000,
        data_5: 1000,
        data_6: 1000,
        data_7: 1000,
      },
      //中
      centerForm: {},
      centerOption1: [],
      centerOption2: [],
      centerOption3: [],
      centerOption4: [],
      centerOption5: [],
      //右
      rightData1: [],
      rightData2: [],
      rightData3: [],
    }
  },
  computed: {
    leftData1Config() {
      return {
        number: [this.leftData.data_1],
        content: '{nt}个',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    leftData2Config() {
      return {
        number: [this.leftData.data_2],
        content: '{nt}个',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    leftData3Config() {
      return {
        number: [this.leftData.data_3],
        content: '{nt}个',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    leftData4Config() {
      return {
        number: [this.leftData.data_4],
        content: '{nt}个',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    leftData5Config() {
      return {
        number: [this.leftData.data_5],
        content: '{nt}个',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    leftData6Config() {
      return {
        number: [this.leftData.data_6],
        content: '{nt}元',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    leftData7Config() {
      return {
        number: [this.leftData.data_6],
        content: '{nt}个',
        style: {
          fontSize: 24,
          fill: '#3de7c9'
        }
      }
    },
    rightConfig1() {
      let x = []
      let data = []

      this.rightData1.forEach(item => {
        x.push(item.label)
        data.push(item.value)
      })

      return {
        title: {
          text: '统计各部门签订合同金额',
          textStyle: {
            color: '#fff'
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisTick: {
              alignWithLabel: true
            },
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
          }
        ],
        yAxis: [
          {
            type: 'value',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
          }
        ],
        series: [
          {
            name: '金额',
            type: 'bar',
            barWidth: '60%',
            colorBy: 'data',
            data: data
          }
        ]
      };
    },
    rightConfig2() {
      let x = []
      let data1 = []
      let maxData1 = 0
      let data2 = []

      this.rightData2.forEach(item => {
        x.push(item.label)
        data1.push(item.value1)
        if (item.value1 > maxData1) {
          maxData1 = item.value1
        }
        data2.push(item.value2)
      })
      //maxData1 乘1.5取整十
      let max1 = Math.ceil(maxData1 * 1.2 / 10) * 10

      return {
        title: {
          text: '统计一飞院各部门签订合同个数、金额',
          textStyle: {
            color: '#fff'
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        grid: {
          left: '3%',
          right: '4%',
          bottom: '3%',
          containLabel: true
        },
        xAxis: [
          {
            type: 'category',
            data: x,
            axisTick: {
              alignWithLabel: true
            },
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
          }
        ],
        yAxis: [
          {
            type: 'value',
            name: '合同个数',
            scale: true,
            max: max1,
            color: "#fff",
            axisLabel: {
              textStyle: {
                color: "#fff",
              },
            },
            axisLine: {
              show: false,
            }
          },
          {
            type: 'value',
            name: '合同金额',
            scale: true,
            axisLabel: {
              textStyle: {
                color: "#fff",
              },
            },
            axisLine: {
              show: false,
            }
          },
        ],
        series: [
          {
            name: '合同个数',
            type: 'line',
            colorBy: 'series',
            boundaryGap: [0.2, 0.2],
            data: data1
          },
          {
            name: '合同金额',
            type: 'bar',
            barWidth: '60%',
            colorBy: 'data',
            yAxisIndex: 1,
            boundaryGap: [0.2, 0.2],
            data: data2
          }
        ]
      };
    },
    rightConfig3() {
      let data = []
      this.rightData3.forEach(item => {
        data.push({ value: item.value, name: item.label })
      })
      return {
        title: {
          text: '根据客户类型统计金额占比',
          textStyle: {
            color: '#fff'
          }
        },
        tooltip: {
          trigger: 'item'
        },
        series: [
          {
            name: '合同金额',
            type: 'pie',
            radius: '50%',
            data: data,
            label: {
              color: '#fff',
              formatter: '{b} {{d}%}',
            },
            emphasis: {
              itemStyle: {
                shadowColor: '#fff'
              }
            }
          }
        ]
      };
    }
  },
  methods: {
    showDialog(year = '') {
      this.dialogVisible = true
      this.year = year
      this.fetchLeft()
      this.fetchCenter()
      this.fetchRight()
    },
    closeDialog() {
      this.dialogVisible = false
    },
    fetchLeft() {
      GetLeftData(this.year).then(res => {
        if (res.success) {
          this.leftData = res.data
        }
      })
    },
    fetchCenter() {
      GetOption1(this.year).then(res => {
        if (res.success) {
          this.centerOption1 = res.data
        }
      })
      GetOption2(this.year).then(res => {
        if (res.success) {
          this.centerOption2 = res.data
        }
      })
      GetOption3(this.year).then(res => {
        if (res.success) {
          this.centerOption3 = res.data
        }
      })
      GetOption4(this.year).then(res => {
        if (res.success) {
          this.centerOption4 = res.data
        }
      })
      GetOption5(this.year).then(res => {
        if (res.success) {
          this.centerOption5 = res.data
        }
      })
    },
    fetchRight() {
      GetRightData(this.year, this.centerForm).then(res => {
        if (res.success) {
          this.rightData1 = res.data.data_1
          this.rightData2 = res.data.data_2
          this.rightData3 = res.data.data_3
        }
      })
    }
  },
  watch: {
    centerForm: {
      deep: true,
      handler(newVal) {
        this.fetchRight()
      }
    }
  }
}
</script>

<style lang="scss" scoped>
// dialog背景
:deep(.el-dialog) {
  background-color: #1860cc;
  opacity: 0.95;
}

// dialog标题
:deep(.el-dialog__title) {
  color: #fff;
}

// 主容器
.main-container {
  width: 100%;
  min-height: 400px;
  display: flex;
  color: #fff
}

// left
.left {
  width: 25%;

  .left-item {
    width: 100%;

    :deep(.dv-digital-flop) {
      width: 40%;
      margin: auto;
    }
  }
}

// center
.center {
  width: 25%;

  .center-item1 {
    width: 100%;
    height: 67%;
    text-align: center;
  }

  .center-item2 {
    width: 100%;
    height: 33%;
  }
}

//表单label
:deep(.el-form-item__label) {
  color: #fff;
  line-height: 14px;
}

.right {
  width: 50%;
  margin: 0 64px;

  .right-item {
    width: 100%;
    height: 50%;
    margin: 0 auto;
  }
}
</style>
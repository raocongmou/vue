<template>
  <div class="contents">
    <div class="contetn_left">
      <div class="pagetab">
        <i class="left-arraw arraw" @click="handlePreview1"></i>
        <i class="right-arraw arraw" @click="handleNextview1"></i>
        <div class="maptitle">
          <div class="zuo"></div>
            <span class="titletext" @click="openPage(index)" style="cursor: pointer">{{titleList[index]}}</span>
          <div class="you"></div>
        </div>
      </div>
      <ItemWrap
        class="contetn_left-bottom contetn_lr-item"
        title="各部门考核完成情况"
        style="padding: 0 10px 16px 10px"
      >
        <RightCenter :index="index" :list="rightCenter" />
      </ItemWrap>
      <ItemWrap
        class="contetn_left-bottom contetn_lr-item"
        title="年度完成情况统计"
      >
        <RightTop :list="rightTop" :index="index" />
      </ItemWrap>
    </div>
    <div class="contetn_center">
      <ItemWrap class="contetn_center-bottom" title="完成计划">
        <Center :center="center" />
      </ItemWrap>
      <CenterMap class="contetn_center_top" :regionCode="regionCode" :dataList="dataList" />
    </div>
    <div class="contetn_right">
      <div class="pagetab">
        <i class="left-arraw arraw" @click="handlePreview2"></i>
        <i class="right-arraw arraw" @click="handleNextview2"></i>
        <div class="maptitle">
          <div class="zuo"></div>
            <span class="titletext">{{titleList[indey]}}</span>
          <div class="you"></div>
        </div>
      </div>
      <ItemWrap
        class="contetn_left-bottom contetn_lr-item"
        title="各部门考核完成情况"
        style="padding: 0 10px 16px 10px"
      >
        <RightCenter :index="indey" :list="rightCenter" />
      </ItemWrap>
      <ItemWrap
        class="contetn_left-bottom contetn_lr-item"
        title="年度完成情况统计"
      >
        <RightTop :list="rightTop" :index="indey" />
      </ItemWrap>
    </div>
    <!-- 市场看板 -->
    <Pageone ref="pageoneRef" />
  </div>
</template>

<script>
import CenterMap from "./center-map.vue";
import Center from "./center.vue";
import RightTop from "./right-top.vue";
import RightCenter from "./right-center.vue";
import { getBigScreeInfo } from '@/api/main'
import { graphic } from "echarts"

export default {
  components: {
    CenterMap,
    RightTop,
    RightCenter,
    Center,
  },
  data() {
    return {
      year: '',
      timer: null,
      center: null,
      index: 0,
      indey: 1,
      regionCode: '',
      dataList: [],
      titleList: ['市场', '收入', '交付'],
      rightTop: [ //折线图
        {
          xAxis: {
            type: "category",
            data: [],
            boundaryGap: false,
            splitLine: {
              show: true,
              lineStyle: {
                color: "rgba(31,99,163,.2)",
              },
            },
            axisLine: {
              lineStyle: {
                color: "rgba(31,99,163,.1)",
              },
            },
            axisLabel: {
              color: "#7EB7FD",
              fontWeight: "500",
            },
          },
          yAxis: {
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "rgba(31,99,163,.2)",
              },
            },
            axisLine: {
              lineStyle: {
                color: "rgba(31,99,163,.1)",
              },
            },
            axisLabel: {
              color: "#7EB7FD",
              fontWeight: "500",
            },
          },
          tooltip: {
            trigger: "axis",
            backgroundColor: "rgba(0,0,0,.6)",
            borderColor: "rgba(147, 235, 248, .8)",
            textStyle: {
              color: "#FFF",
            },
          },
          grid: {
            show: true,
            left: "10px",
            right: "30px",
            bottom: "10px",
            top: "28px",
            containLabel: true,
            borderColor: "#1F63A3",
          },
          series: [
            {
              data: [],
              type: "line",
              smooth: true,
              symbol: "none", //去除点
              name: "今年完成业绩（万元）",
              color: "rgba(252,144,16,.7)",
              areaStyle: {
                //右，下，左，上
                color: new graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: "rgba(252,144,16,.7)",
                    },
                    {
                      offset: 1,
                      color: "rgba(252,144,16,.0)",
                    },
                  ],
                  false
                ),
              },
              markPoint: {
                data: [
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "rect",
                    symbolSize: [60, 26],
                    symbolOffset: [0, -20],
                    itemStyle: {
                      color: "rgba(0,0,0,0)",
                    },
                    label: {
                      color: "#FC9010",
                      backgroundColor: "rgba(252,144,16,0.1)",
                      borderRadius: 6,
                      padding: [7, 14],
                      borderWidth: 0.5,
                      borderColor: "rgba(252,144,16,.5)",
                      formatter: "今年：{c}",
                    },
                  },
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "circle",
                    symbolSize: 6,
                    itemStyle: {
                      color: "#FC9010",
                      shadowColor: "#FC9010",
                      shadowBlur: 8,
                    },
                    label: {
                      formatter: "",
                    },
                  },
                ],
              },
            },
            {
              data: [],
              type: "line",
              smooth: true,
              symbol: "none", //去除点
              name: "去年完成业绩（万元）",
              color: "rgba(9,202,243,.7)",
              areaStyle: {
                //右，下，左，上
                color: new graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: "rgba(9,202,243,.7)",
                    },
                    {
                      offset: 1,
                      color: "rgba(9,202,243,.0)",
                    },
                  ],
                  false
                ),
              },
              markPoint: {
                data: [
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "rect",
                    symbolSize: [60, 26],
                    symbolOffset: [0, -20],
                    itemStyle: {
                      color: "rgba(0,0,0,0)",
                    },
                    label: {
                      color: "#09CAF3",
                      backgroundColor: "rgba(9,202,243,0.1)",

                      borderRadius: 6,
                      borderColor: "rgba(9,202,243,.5)",
                      padding: [7, 14],
                      formatter: "去年：{c}",
                      borderWidth: 0.5,
                    },
                  },
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "circle",
                    symbolSize: 6,
                    itemStyle: {
                      color: "#09CAF3",
                      shadowColor: "#09CAF3",
                      shadowBlur: 8,
                    },
                    label: {
                      formatter: "",
                    },
                  },
                ],
              },
            },
          ],
        },
        {
          xAxis: {
            type: "category",
            data: [],
            boundaryGap: false, // 不留白，从原点开始
            splitLine: {
              show: true,
              lineStyle: {
                color: "rgba(31,99,163,.2)",
              },
            },
            axisLine: {
              // show:false,
              lineStyle: {
                color: "rgba(31,99,163,.1)",
              },
            },
            axisLabel: {
              color: "#7EB7FD",
              fontWeight: "500",
            },
          },
          yAxis: {
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "rgba(31,99,163,.2)",
              },
            },
            axisLine: {
              lineStyle: {
                color: "rgba(31,99,163,.1)",
              },
            },
            axisLabel: {
              color: "#7EB7FD",
              fontWeight: "500",
            },
          },
          tooltip: {
            trigger: "axis",
            backgroundColor: "rgba(0,0,0,.6)",
            borderColor: "rgba(147, 235, 248, .8)",
            textStyle: {
              color: "#FFF",
            },
          },
          grid: {
            //布局
            show: true,
            left: "10px",
            right: "30px",
            bottom: "10px",
            top: "28px",
            containLabel: true,
            borderColor: "#1F63A3",
          },
          series: [
            {
              data: [],
              type: "line",
              smooth: true,
              symbol: "none", //去除点
              name: "今年",
              color: "rgba(252,144,16,.7)",
              areaStyle: {
                //右，下，左，上
                color: new graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: "rgba(252,144,16,.7)",
                    },
                    {
                      offset: 1,
                      color: "rgba(252,144,16,.0)",
                    },
                  ],
                  false
                ),
              },
              markPoint: {
                data: [
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "rect",
                    symbolSize: [60, 26],
                    symbolOffset: [0, -20],
                    itemStyle: {
                      color: "rgba(0,0,0,0)",
                    },
                    label: {
                      color: "#FC9010",
                      backgroundColor: "rgba(252,144,16,0.1)",
                      borderRadius: 6,
                      padding: [7, 14],
                      borderWidth: 0.5,
                      borderColor: "rgba(252,144,16,.5)",
                      formatter: "今年：{c}",
                    },
                  },
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "circle",
                    symbolSize: 6,
                    itemStyle: {
                      color: "#FC9010",
                      shadowColor: "#FC9010",
                      shadowBlur: 8,
                    },
                    label: {
                      formatter: "",
                    },
                  },
                ],
              },
            },
            {
              data: [],
              type: "line",
              smooth: true,
              symbol: "none", //去除点
              name: "去年",
              color: "rgba(9,202,243,.7)",
              areaStyle: {
                //右，下，左，上
                color: new graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: "rgba(9,202,243,.7)",
                    },
                    {
                      offset: 1,
                      color: "rgba(9,202,243,.0)",
                    },
                  ],
                  false
                ),
              },
              markPoint: {
                data: [
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "rect",
                    symbolSize: [60, 26],
                    symbolOffset: [0, -20],
                    itemStyle: {
                      color: "rgba(0,0,0,0)",
                    },
                    label: {
                      color: "#09CAF3",
                      backgroundColor: "rgba(9,202,243,0.1)",

                      borderRadius: 6,
                      borderColor: "rgba(9,202,243,.5)",
                      padding: [7, 14],
                      formatter: "去年：{c}",
                      borderWidth: 0.5,
                    },
                  },
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "circle",
                    symbolSize: 6,
                    itemStyle: {
                      color: "#09CAF3",
                      shadowColor: "#09CAF3",
                      shadowBlur: 8,
                    },
                    label: {
                      formatter: "",
                    },
                  },
                ],
              },
            },
          ],
        },
        {
          xAxis: {
            type: "category",
            data: [],
            boundaryGap: false, // 不留白，从原点开始
            splitLine: {
              show: true,
              lineStyle: {
                color: "rgba(31,99,163,.2)",
              },
            },
            axisLine: {
              // show:false,
              lineStyle: {
                color: "rgba(31,99,163,.1)",
              },
            },
            axisLabel: {
              color: "#7EB7FD",
              fontWeight: "500",
            },
          },
          yAxis: {
            type: "value",
            splitLine: {
              show: true,
              lineStyle: {
                color: "rgba(31,99,163,.2)",
              },
            },
            axisLine: {
              lineStyle: {
                color: "rgba(31,99,163,.1)",
              },
            },
            axisLabel: {
              color: "#7EB7FD",
              fontWeight: "500",
            },
          },
          tooltip: {
            trigger: "axis",
            backgroundColor: "rgba(0,0,0,.6)",
            borderColor: "rgba(147, 235, 248, .8)",
            textStyle: {
              color: "#FFF",
            },
          },
          grid: {
            //布局
            show: true,
            left: "10px",
            right: "30px",
            bottom: "10px",
            top: "28px",
            containLabel: true,
            borderColor: "#1F63A3",
          },
          series: [
            {
              data: [],
              type: "line",
              smooth: true,
              symbol: "none", //去除点
              name: "今年",
              color: "rgba(252,144,16,.7)",
              areaStyle: {
                //右，下，左，上
                color: new graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: "rgba(252,144,16,.7)",
                    },
                    {
                      offset: 1,
                      color: "rgba(252,144,16,.0)",
                    },
                  ],
                  false
                ),
              },
              markPoint: {
                data: [
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "rect",
                    symbolSize: [60, 26],
                    symbolOffset: [0, -20],
                    itemStyle: {
                      color: "rgba(0,0,0,0)",
                    },
                    label: {
                      color: "#FC9010",
                      backgroundColor: "rgba(252,144,16,0.1)",
                      borderRadius: 6,
                      padding: [7, 14],
                      borderWidth: 0.5,
                      borderColor: "rgba(252,144,16,.5)",
                      formatter: "今年：{c}",
                    },
                  },
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "circle",
                    symbolSize: 6,
                    itemStyle: {
                      color: "#FC9010",
                      shadowColor: "#FC9010",
                      shadowBlur: 8,
                    },
                    label: {
                      formatter: "",
                    },
                  },
                ],
              },
            },
            {
              data: [],
              type: "line",
              smooth: true,
              symbol: "none", //去除点
              name: "去年",
              color: "rgba(9,202,243,.7)",
              areaStyle: {
                //右，下，左，上
                color: new graphic.LinearGradient(
                  0,
                  0,
                  0,
                  1,
                  [
                    {
                      offset: 0,
                      color: "rgba(9,202,243,.7)",
                    },
                    {
                      offset: 1,
                      color: "rgba(9,202,243,.0)",
                    },
                  ],
                  false
                ),
              },
              markPoint: {
                data: [
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "rect",
                    symbolSize: [60, 26],
                    symbolOffset: [0, -20],
                    itemStyle: {
                      color: "rgba(0,0,0,0)",
                    },
                    label: {
                      color: "#09CAF3",
                      backgroundColor: "rgba(9,202,243,0.1)",

                      borderRadius: 6,
                      borderColor: "rgba(9,202,243,.5)",
                      padding: [7, 14],
                      formatter: "去年：{c}",
                      borderWidth: 0.5,
                    },
                  },
                  {
                    name: "最大值",
                    type: "max",
                    valueDim: "y",
                    symbol: "circle",
                    symbolSize: 6,
                    itemStyle: {
                      color: "#09CAF3",
                      shadowColor: "#09CAF3",
                      shadowBlur: 8,
                    },
                    label: {
                      formatter: "",
                    },
                  },
                ],
              },
            },
          ],
        },
      ],
      // 柱状统计图配置项
      rightCenter: [
        {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow' 
            }
          },
          
          legend: {
            textStyle: {
              color: '#fff'
            },
          },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
          },
          xAxis: {
            type: 'value',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
          },
          yAxis: {
            type: 'category',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
            data: []
          },
          series: [
            {
              name: '完成',
              type: 'bar',
              stack: 'total',
              itemStyle: {
                color: '#ee6666'
              },
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: []
            },
            {
              name: '未完成',
              type: 'bar',
              stack: 'total',
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: [],
              itemStyle: {
                color: '#fac858'
              },
              label: {
                show: true,
              },
              emphasis: {
                color: 'blue'
              }
            }
          ]
        },
        {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow' 
            }
          },
          
          legend: {
            textStyle: {
              color: '#fff'
            },
          },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
          },
          xAxis: {
            type: 'value',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
          },
          yAxis: {
            type: 'category',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
            data: []
          },
          series: [
            {
              name: '完成',
              type: 'bar',
              stack: 'total',
              itemStyle: {
                color: '#ee6666'
              },
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: []
            },
            {
              name: '未完成',
              type: 'bar',
              stack: 'total',
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: [],
              itemStyle: {
                color: '#fac858'
              },
              label: {
                show: true,
              },
              emphasis: {
                color: 'blue'
              }
            }
          ]
        },
        {
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow' 
            }
          },
          
          legend: {
            textStyle: {
              color: '#fff'
            },
          },
          grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
          },
          xAxis: {
            type: 'value',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
          },
          yAxis: {
            type: 'category',
            axisLabel: {
              textStyle: {
                color: "rgba(219,225,255,1)",
              },
            },
            data: []
          },
          series: [
            {
              name: '完成',
              type: 'bar',
              stack: 'total',
              itemStyle: {
                color: '#ee6666'
              },
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: []
            },
            {
              name: '未完成',
              type: 'bar',
              stack: 'total',
              label: {
                show: true
              },
              emphasis: {
                focus: 'series'
              },
              data: [],
              itemStyle: {
                color: '#fac858'
              },
              label: {
                show: true,
              },
              emphasis: {
                color: 'blue'
              }
            }
          ]
        },
      ]
    };
  },
  filters: {
    numsFilter(msg) {
      return msg || 0;
    },
  },
  created() {
    getBigScreeInfo(this.year).then(res => {
      /***
       * 中间4个数据 
       */
       this.center = res.data.center
      /***
       * 柱状统计图
       */
       // 纵坐标标签数据
      const yAxis_data_1 = res.data.group_1.data_1.map(item => item.name)
      this.rightCenter[0].yAxis.data = [...yAxis_data_1]
      const yAxis_data_2 = res.data.group_2.data_1.map(item => item.name)
      this.rightCenter[1].yAxis.data = [...yAxis_data_2]
      const yAxis_data_3 = res.data.group_3.data_1.map(item => item.name)
      this.rightCenter[2].yAxis.data = [...yAxis_data_3]
      // 完成
      const series_data_1 = res.data.group_1.data_1.map(item => item.value1)
      this.rightCenter[0].series[0].data = [...series_data_1]
      const series_data_2 = res.data.group_2.data_1.map(item => item.value1)
      this.rightCenter[1].series[0].data = [...series_data_2]
      const series_data_3 = res.data.group_3.data_1.map(item => item.value1)
      this.rightCenter[2].series[0].data = [...series_data_3]
      // 未完成
      const series2_data_1 = res.data.group_1.data_1.map(item => item.value1)
      this.rightCenter[0].series[1].data = [...series2_data_1]
      const series2_data_2 = res.data.group_2.data_1.map(item => item.value1)
      this.rightCenter[1].series[1].data = [...series2_data_2]
      const series2_data_3 = res.data.group_3.data_1.map(item => item.value1)
      this.rightCenter[2].series[1].data = [...series2_data_3]
      /***
       * 折线统计图展示
       */
      const xAxis_data_1 = res.data.group_1.data_2.map(item => item.data_x)[0]
      this.rightTop[0].xAxis.data = [...xAxis_data_1]
      const xAxis_data_2 = res.data.group_2.data_2.map(item => item.data_x)[0]
      this.rightTop[1].xAxis.data = [...xAxis_data_2]
      const xAxis_data_3 = res.data.group_3.data_2.map(item => item.data_x)[0]
      this.rightTop[2].xAxis.data = [...xAxis_data_3]
      // 今年
      const series_data_y1 = res.data.group_1.data_2.map(item => item.data_y1)[0]
      this.rightTop[0].series[0].data = [...series_data_y1]
      const series_data_y2 = res.data.group_2.data_2.map(item => item.data_y1)[0]
      this.rightTop[1].series[0].data = [...series_data_y2]
      const series_data_y3 = res.data.group_3.data_2.map(item => item.data_y1)[0]
      this.rightTop[2].series[0].data = [...series_data_y3]
      // 去年
      const series2_data_y1 = res.data.group_1.data_2.map(item => item.data_y2)[0]
      this.rightTop[0].series[1].data = [...series2_data_y1]
      const series2_data_y2 = res.data.group_2.data_2.map(item => item.data_y2)[0]
      this.rightTop[1].series[1].data = [...series2_data_y2]
      const series2_data_y3 = res.data.group_3.data_2.map(item => item.data_y2)[0]
      this.rightTop[2].series[1].data = [...series2_data_y3]
      /***
       * 地图数据展示
       */
      this.dataList = [...res.data.map.dataList]
      this.regionCode = res.data.map.regionCode
    })
  },
  watch: {
    '$store.state.setting.zdbfSwiper': {
      handler(newVal) {
        if(newVal) {
          this.timer = setInterval(() => {
            this.handleNextview1()
            this.handleNextview2()
            setTimeout(() => { 
              if(this.index == 0){
                this.$refs.pageoneRef.showDialog()
              }
            },5000)//5s开二级
            setTimeout(() => { 
              if(this.index == 0){
                this.$refs.pageoneRef.closeDialog()
              }
            },10000)//10s关二级
          }, 15000) // 15s切换类别
        } else {
          clearInterval(this.timer)
          this.timer = null
        }
      },
      immediate: true,
      deep: true
    }
  },
  destroyed() {
    clearInterval(this.timer)
  },
  methods: {
    // 上一组
    handlePreview1() {
      if(this.index === 0) {
        this.index = this.rightCenter.length - 1
      } else {
        this.index--
      }
    },
    // 下一组
    handleNextview1() {
      if(this.index === this.rightCenter.length - 1) {
        this.index = 0
      } else {
        this.index++
      }
    },
    handlePreview2() {
      if(this.indey === 0) {
        this.indey = this.rightCenter.length - 1
      } else {
        this.indey--
      }
    },
    // 下一组
    handleNextview2() {
      if(this.indey === this.rightCenter.length - 1) {
        this.indey = 0
      } else {
        this.indey++
      }
    },
    // 打开二级页面
    openPage(index){
      if(index == 0){
        this.$refs.pageoneRef.showDialog()
      }
    }
  },
};
</script>
<style lang="scss" scoped>
.contents {
  .contetn_left,
  .contetn_right {
    width: 540px;
    box-sizing: border-box;
  }

  .contetn_center {
    width: 720px;
  }

  //左右两侧 三个块
  .contetn_lr-item {
    height: 400px;
    /* height: 465px; */
  }

  .contetn_center_top {
    width: 100%;
  }

  // 中间
  .contetn_center {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .contetn_center-bottom {
    height: 315px;
    margin-top: 20px;
  }

  //左边 右边 结构一样
  .contetn_left,
  .contetn_right {
    display: flex;
    flex-direction: column;
    /* justify-content: space-around; */
    justify-content: space-between;
    position: relative;
  }
}


@keyframes rotating {
    0% {
        -webkit-transform: rotate(0) scale(1);
        transform: rotate(0) scale(1);
    }
    50% {
        -webkit-transform: rotate(180deg) scale(1.1);
        transform: rotate(180deg) scale(1.1);
    }
    100% {
        -webkit-transform: rotate(360deg) scale(1);
        transform: rotate(360deg) scale(1);
    }
}
</style>

<template>
  <div id="center">
    <div class="bottom-data">
      <div
        class="item-box mt-2"
        v-for="(item,index) in titleItem"
        :key="item.title + Date.now()"
      >
        <div class="d-flex">
          <span class="coin" v-if="index < 3">￥</span>
          <dv-digital-flop
            class="dv-dig-flop"
            :config="item.number"
          />
          
        </div>
        <p class="text" style="text-align: center;">
          {{ item.title }}
          <span class="colorYellow">({{item.unit}})</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  props: {
    center: {
      type: Object,
      default: () => ({})
    }
  },
  watch: {
    center: {
      handler(newVal) {
        if(newVal) {
          this.titleItem[0].number.number = [newVal.data_1]
          this.titleItem[1].number.number = [newVal.data_2]
          this.titleItem[2].number.number = [newVal.data_3]
          this.titleItem[3].number.number = [newVal.data_4]
          this.titleItem = [...this.titleItem]
        }
      },
      immediate: true,
      deep: true 
    }
  },
  data() {
    return {
      titleItem: [
        {
          title: '市场年度完成数',
          unit: '万元',
          number: {
            number: [],
            toFixed: 1,
            textAlign: 'left',
            content: '{nt}',
            style: {
              fontSize: 26
            }
          }
        },
        {
          title: '年度收入完成数',
          unit: '万元',
          number: {
            number: [],
            toFixed: 1,
            textAlign: 'left',
            content: '{nt}',
            style: {
              fontSize: 26
            }
          }
        },
        {
          title: '累计回款数',
          unit: '万元',
          number: {
            number: [],
            toFixed: 1,
            textAlign: 'left',
            content: '{nt}',
            style: {
              fontSize: 26
            }
          }
        },
        {
          title: '项目交付数量',
          unit: '个',
          number: {
            number: [],
            toFixed: 1,
            textAlign: 'left',
            content: '{nt}',
            style: {
              fontSize: 26
            }
          }
        },
      ],
    }
  },
}
</script>

<style lang="scss" scoped>
#center {
  display: flex;
  flex-direction: column;
  margin-top: 50px;
  .up {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-around;
    .item {
      border-radius: 6px;
      padding-top: 8px;
      margin-top: 8px;
      width: 25%;
      height: 70px;
      .colorBlue {
        color: #3fc0fb;
      }
      .dv-dig-flop {
        margin-top: 20px;
        width: 150px;
        height: 30px;
      }
    }
  }
  .bottom-data {
    .item-box {
      margin-bottom: 10px;
      .d-flex {
        display: flex;
        justify-content: center;
      } 
      & > div {
        padding-right: 5px;
      }
      font-size: 14px;
      float: right;
      position: relative;
      width: 50%;
      color: #d3d6dd;
      .dv-digital-flop {
        width: 120px;
        height: 30px;
      }
      // 金币
      .coin {
        position: relative;
        top: 6px;
        font-size: 20px;
        color: #ffc107;
      }
      .colorYellow {
        color: yellowgreen;
      }
      p {
        text-align: center;
      }
    }
  }
  /* .down {
    padding: 6px 4px;
    padding-bottom: 0;
    width: 100%;
    display: flex;
    height: 255px;
    justify-content: space-between;
    .bg-color-black {
      border-radius: 5px;
    }
    .ranking {
      padding: 10px;
      width: 59%;
      .dv-scr-rank-board {
        height: 225px;
      }
    }
    .percent {
      width: 40%;
      display: flex;
      flex-wrap: wrap;
      .item {
        width: 50%;
        height: 120px;
        span {
          margin-top: 8px;
          font-size: 14px;
          display: flex;
          justify-content: center;
        }
      }
      .water {
        width: 100%;
        .dv-wa-le-po {
          height: 120px;
        }
      }
    }
  } */
}
</style>

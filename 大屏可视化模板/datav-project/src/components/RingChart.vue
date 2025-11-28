<template>
  <div class="box">
    <div class="content">
      <div class="list">
        <li 
          v-for="item in list" 
          :key="item.id" 
          :class="{active: active === item.id}"
          @click="handleClick(item)"
        >
          {{ item.name }}
        </li>
      </div>
      <div class="title">
        <span>全球手机销量饼状图</span>
      </div>
      <dv-active-ring-chart :config="config" style="width:300px;height:300px" />
    </div>
  </div>
</template>

<script>
  
  export default {
    name: 'RingChart',
    data() {
      return {
        active: 0,
        list: [
          {
            id: 1,
            name: '苹果手机',
            data: [
              {
                name: '第一季度',
                value: 100
              },
              {
                name: '第二季度',
                value: 200
              },
              {
                name: '第三季度',
                value: 300
              },
              {
                name: '第四季度',
                value: 400
              }
            ] 
          },
          {
            id: 2,
            name: '华为手机',
            data: [
              {
                name: '第一季度',
                value: 200
              },
              {
                name: '第二季度',
                value: 300
              },
              {
                name: '第三季度',
                value: 400
              },
              {
                name: '第四季度',
                value: 500
              }
            ] 
          },
          {
            id: 3,
            name: '小米手机',
            data: [
              {
                name: '第一季度',
                value: 300
              },
              {
                name: '第二季度',
                value: 400
              },
              {
                name: '第三季度',
                value: 500
              },
              {
                name: '第四季度',
                value: 600
              }
            ] 
          },
          {
            id: 4,
            name: 'oppo手机',
            data: [
              {
                name: '第一季度',
                value: 400
              },
              {
                name: '第二季度',
                value: 500
              },
              {
                name: '第三季度',
                value: 600
              },
              {
                name: '第四季度',
                value: 700
              }
            ] 
          }
        ],
        config: {
          data: [
            {
              name: '周口',
              value: 55
            },
            {
              name: '南阳',
              value: 120
            },
            {
              name: '西峡',
              value: 78
            },
            {
              name: '驻马店',
              value: 66
            },
            {
              name: '新乡',
              value: 80
            }
          ]
        }
      }
    },
    methods: {
      handleClick(item) {
        this.active = item.id
        this.config = item
      }
    
    }
  }
</script>

<style scoped>
  .box {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    .list {
      width: 120px;
      position: absolute;
      top: 50%;
      left: 10%;
      transform: translateY(-50%);
      margin-bottom: 20px;
      li {
        width: 100%;
        color: #fff;
        font-size: 20px;
        background-color: rgba(255, 255, 255, 0.3);
        border: 1px solid #fff;
        text-align: center;
        padding: 10px;
        cursor: pointer;
        &.active {
          background-color: #409eff;
          color: #000;
        }
      }
    }
  }
  .title {
    font-size: 30px;
    color: #fff;
    margin-bottom: 20px;
    margin-top: 15px;
  }
</style>
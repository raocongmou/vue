<template>
  <div>
    <div>
      <div v-for="item in showList" :key="item.name">
        <span style="margin-left:10px;">
          {{item.name}}
        </span>
      </div>
    </div>
    <div v-if="showList.length > 4" @click="changeFlag" style="text-align: center;">
        <span>
        {{flag?'查看更多':'收起'}}
        </span>
    </div>
  </div>
</template>

<script>
  export default {
    data() {
      return {
        flag: true,
        showList:[
          {name:'aaa'},
          {name:'bbb'},
          {name:'ccc'},
          {name:'ddd'},
        ],
      }
    },
    computed: {
      showdetailList: {
        get: function () {
          if (this.brandFold) {
            if (this.showList.length < 5) {
                return this.showList
            }
            let newList= []
            for (var i = 0; i < 4; i++) {
                let item = this.showList[i]
                newList.push(item)
              }
              return newList
          }
          return this.showList
        },
        set: function (val) {
            this.showList= val
        }
      }
    },
    methods: {
      changeFlag() {
        this.flag= !this.flag
      }
    }
  }
</script>
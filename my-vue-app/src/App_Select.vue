<template>
  <el-select
    v-model="selectedValue"
    v-loadMore="loadMore"
    remote
    filterable
    class="more-select"
    :popper-class="`more-select-dropdown ${loading && 'loading'}`"
    @change="selectChange"
  >
    <!-- 只有isShow定义了false，才进行隐藏，否则正常显示 -->
    <el-option
      v-for="(item, index) in list"
      :key="item.value + `'${index}'`"
      :label="item.label"
      :value="item.value"
    />
  </el-select>
</template>

<script setup lang="ts">
  import { ref, reactive } from 'vue'
  const selectedValue = ref([])
  const selectData = reactive({
    pageIndex: 1,
    pageSize: 5,
    finished: false,
  })

  const loadMore = () => {
    console.log('loadMore');
    // 防抖处理
    setTimeout(() => {
      if (selectData.finished) return
      selectData.pageIndex += 1
      list.value = list.value.concat(list.value)
    }, 500)
  }

  const loading = ref(false)
  const list = ref([
    {
      isShow: true,
      value: 1,
      label: '测试1',
    },
    {
      isShow: true,
      value: 2,
      label: '测试2',
    },
    {
      isShow: true,
      value: 3,
      label: '测试3',
    },
    {
      isShow: true,
      value: 4,
      label: '测试4',
    },
    {
      isShow: true,
      value: 5,
      label: '测试5',
    },
    {
      isShow: true,
      value: 6,
      label: '测试6',
    },
    {
      isShow: true,
      value: 7,
      label: '测试7',
    },
    {
      isShow: true,
      value: 8,
      label: '测试8',
    },
    {
      isShow: true,
      value: 9,
      label: '测试9',
    },
    {
      isShow: true,
      value: 10,
      label: '测试10',
    },
  ])

  const selectChange = () => {
    console.log(2)
  }
</script>

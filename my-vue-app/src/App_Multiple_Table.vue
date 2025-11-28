<template>
  <el-table :data="tableData" style="width: 100%">
    <template v-for="(col, i) in columns" :key="i">
      <el-table-column 
        :prop="col.prop ? col.prop : ''" 
        :label="col.label"
        :width="col.width"
      >
        <template v-if="col.children">
          <el-table-column
            v-for="(subCol, j) in col.children" :key="j"
            :prop="subCol.prop"
            :label="subCol.label"
            :width="subCol.width"
          />
        </template>
      </el-table-column>
    </template>
  </el-table>
</template>

<script lang="ts" setup>
const tableData = [
  {
    date: '2016-05-03',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-02',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-04',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-01',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-08',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-06',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
  {
    date: '2016-05-07',
    name: 'Tom',
    state: 'California',
    city: 'Los Angeles',
    address: 'No. 189, Grove St, Los Angeles',
    zip: 'CA 90036',
  },
]
 // ....不要改你的表头啊,我以为你知道了
const columns = [
  {
    prop: 'date',
    label: 'Date',
    width: '150',
    id: 1,
  },
  {
    label: 'Delivery Info',
    id: 2,
    children: [
      {
        prop: 'name',
        label: 'Name',
        width: '120',
        id: 21,
      },
      {
        prop: 'state',
        label: 'State',
        width: '120',
        id: 22,
      },
      {
        prop: 'city',
        label: 'City',
        width: '120',
        id: 23,
      },
      {
        prop: 'address',
        label: 'Address',
        id: 24,
      },
      {
        prop: 'zip',
        label: 'Zip',
        width: '120',
        id: 25,
      },
    ]
  },
]
</script>
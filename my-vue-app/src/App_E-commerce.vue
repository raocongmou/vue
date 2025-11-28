<template>
  <el-table
    :data="tableData"
    border
    style="width: 100%; margin: 10px"
    :headerCellStyle="headerCellStyle"
    :span-method="spanMethod"
    row-class-name="customClassName"
  >
    <template v-for="col in columns" :key="col.prop">
      <el-table-column
        :prop="col.prop ? col.prop : ''"
        :label="col.label"
        :align="col.align ? col.align : 'center'"
        :minWidth="col.minWidth"
        :formatter="col.formatter"
        :type="col.type"
        :render-header="col.renderHeader"
      >
        <template #default="scope">
          <!-- <div
            style="
              left: 0px;
              width: 100%;
              height: 24px;
              padding: 10px 20px;
              line-height: 30px;
              background-color: #abcdef;
              position: absolute;
              z-index: 2;
              top: 0;
              display: flex;
              justify-content: space-around;
            "
          >
          {{scope.row}}
          </div> -->
          <tr>
            <td>11111</td>
          </tr>
          <tr>
            <td>22222</td>
          </tr>
          <!-- <div
            style="
              left: -60px;
              width: 100%;
              height: 88px;
              padding: 10px 20px;
              line-height: 30px;
              background-color: #fafafa;
              position: absolute;
              z-index: 2;
              top: 40;
              display: flex;
              justify-content: space-around;
            "
          >
            11112
          </div> -->
        </template>
      </el-table-column>
    </template>
    <!-- <el-table-column label="操作" align="center" width="100" fixed="right">
      <template #default="scope">
        <el-link type="primary" size="small">详情</el-link>
        <el-link type="primary" size="small">更多操作</el-link>
      </template>
    </el-table-column> -->
  </el-table>
</template>

<script setup>
import { h } from 'vue'
import { ElIcon, ElImage } from 'element-plus'
import { Edit } from '@element-plus/icons-vue'

const tableData = [
  {
    header: {
      themeTitle: 'TEMU',
      themeOrderNo: '10353945319700000',
      themeStore: 'JSSHEC PET',
      themeOrderOrigin: '线上订单',
      themeCustomerRemark: '---',
    },
    img: 'https://cube.elemecdn.com/6/94/4d3ea53c084bad6931a56d5158a48jpeg.jpeg',
    sendProduct: {
      name: 'pm',
      SKU: 'sku',
      stockUpStore: '淘宝',
    },
    orderProduct: {
      platformNo: 'PO-211-19800111111',
      MSKU: 'T-PET-WSDG',
      variantAttr: 'Dark Gray',
      title: 'Pet Sofa Couc Chair',
      productId: '9940032872',
    },
    moreProductInfo: {
      productRemark: '商品备注111',
    },
    sendStatus: {
      status: '平台发货',
      icon: 'el-icon-edit',
    },
    sendInfo: {
      sendWare: '淘宝', // 发货仓库
      sendMethod: '快递', // 发货方式
      mailingTaxNumber: '顺丰', // 寄件税号
      waybillNumber: '123456789', // 运单号
      trackingNumber: '999999', // 跟踪号
    },
    receiveInfo: {
      receiveName: '张三', // 收件人
      receiveAddress: '广东省广州市天河区', // 收件地址
      customerLogistics: '123456789', // 客选物流
      buyerMessage: '123456789', // 买家留言
    },
  },
]
const headerCellStyle = {
  color: '#000',
  background: '#f1f4f9',
}
const spanMethod = ({ row, column, rowIndex, columnIndex }) => {
  // if(columnIndex === 0) {
  //   return {
  //     rowspan: 1,
  //     colspan: 2
  //   }
  // } else {
  //   return {
  //     rowspan: 1,
  //     colspan: 1
  //   }
  // }
}
const columns = [
  {
    type: 'selection',
    // width: '50',
  },
  {
    prop: 'img',
    label: '图片',
    minWidth: '100',
    formatter: (row) => {
      return h(ElImage, {
        src: row.img,
        fit: 'cover',
        style: {
          width: '80px',
          height: '80px',
        },
      })
    },
  },
  // {
  //   prop: 'sendProduct',
  //   label: '发货产品',
  //   minWidth: '100',
  //   formatter: (row) => {
  //     return h('div', [
  //       h('div', '品名：' + row.sendProduct.name),
  //       h('div', 'SKU：' + row.sendProduct.SKU),
  //       h('div', '备货店铺：' + row.sendProduct.stockUpStore),
  //     ])
  //   },
  // },
  // {
  //   prop: 'orderProduct',
  //   label: '订购商品',
  //   minWidth: '120',
  //   formatter: (row) => {
  //     return h('div', [
  //       h('div', '平台订单号：' + row.orderProduct.platformNo),
  //       h('div', 'MSKU：' + row.orderProduct.MSKU),
  //       h('div', '变体属性：' + row.orderProduct.variantAttr),
  //       h('div', '标题：' + row.orderProduct.title),
  //       h('div', '商品ID：' + row.orderProduct.productId),
  //     ])
  //   },
  // },
  // {
  //   prop: 'moreProductInfo',
  //   label: '更多商品信息',
  //   minWidth: '100',
  //   formatter: (row) => {
  //     return h('div', '商品备注：' + row.moreProductInfo.productRemark)
  //   },
  // },
  // {
  //   prop: 'sendStatus',
  //   label: '发货状态',
  //   minWidth: '100',
  //   formatter: (row) => {
  //     return h('div', [h(ElIcon, {}, Edit), h('span', row.sendStatus.status)])
  //   },
  // },
  // {
  //   prop: 'sendInfo',
  //   label: '发货信息',
  //   minWidth: '100',
  //   formatter: (row) => {
  //     return h('div', [
  //       h('div', '发货仓库：' + row.sendInfo.sendWare),
  //       h('div', '发货方式：' + row.sendInfo.sendMethod),
  //       h('div', '寄件税号：' + row.sendInfo.mailingTaxNumber),
  //       h('div', '运单号：' + row.sendInfo.waybillNumber),
  //       h('div', '跟踪号：' + row.sendInfo.trackingNumber),
  //     ])
  //   },
  // },
  // {
  //   prop: 'receiveInfo',
  //   label: '收件信息',
  //   minWidth: '100',
  //   formatter: (row) => {
  //     return h('div', [
  //       h('div', '收件人：' + row.receiveInfo.receiveName),
  //       h('div', '收件地址：' + row.receiveInfo.receiveAddress),
  //       h('div', '客选物流：' + row.receiveInfo.customerLogistics),
  //       h('div', '买家留言：' + row.receiveInfo.buyerMessage),
  //     ])
  //   },
  // },
]
</script>

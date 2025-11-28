<script setup>
  import Layout from "@/layout/index.vue";
  import "@/test/b.js";//张三
  import "@/test/a.js";//李四
  import { test } from "@/test/test.js";
  console.log("test", test);

  function getAddress(obj) {
    return obj.toString().match(/\[object\s(.*)\]/)[1];
}

var obj = {};
console.log(getAddress(obj));

  // const config = [
  //   {
  //     path: '/login',
  //     name: 'Login',
  //   },
  //   {
  //     path: '/main',
  //     name: 'Main',
  //   },
  // ];
  // class Test {
  //   constructor(config) {
  //     this.config = config
  //   }
  // }
  // const test1 = new Test(config)
  // const test2 = new Test(config)
  // console.log(test1 === test2); // false
  // // Bearer 
  // const ws0 = new WebSocket("ws://oa-api-origin.8635959.xyz/im/chat?Authorization=7333ec76-10c2-4880-934e-471962f56130")
  // ws0.addEventListener('open',e=>{
  //   console.log('rao与服务端连接打开->',e)
  // },false)

  
  // ws0.addEventListener('message',e=>{
  //   console.log('rao来自服务端的消息->',e)
  // },false)

  // const ws = new WebSocket("ws://oa-api-origin.8635959.xyz/im/chat?Authorization=28b3990f-ec6e-4ec0-8f26-efd7ccf874ee")
  // ws.addEventListener('open',e=>{
  //   console.log('与服务端连接打开->',e)
  // },false)
  
  // ws.addEventListener('message',e=>{
  //   console.log('来自服务端的消息->',e)
  // },false)
  
</script>

<template>
  <Layout />
</template>

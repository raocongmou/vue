<template>
  <div class="wrapper" ref="wrapper">
    <div class="chat content">
      <template 
        v-for="message in messageList"
        v-if="messageList && messageList.length"
        :key="message.id"
      >
        <div class="receive">
          <img src="@/assets/R-C.jpg"/>
          <span class="message-box">{{message.content}}</span>
        </div>
      </template>
    </div>
  </div>
  <div class="message-send" @keydown="handleKeyup">
    <el-input v-model="content" />
    <el-button type="primary" @click="handleSendMsg" >发送消息</el-button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import BScroll  from 'better-scroll'

const scroll = ref(null)
const wrapper = ref('')
onMounted(() => {
  scroll.value = new BScroll (wrapper.value, {
    
  })
})
const content = ref('')
const messageList = ref([
  {
    id: 1,
    content: '你是谁'
  },
  // {
  //   id: 2,
  //   content: '你是谁'
  // },
  // {
  //   id: 3,
  //   content: '你是谁'
  // },
  // {
  //   id: 4,
  //   content: '你是谁'
  // },
  // {
  //   id: 5,
  //   content: '你是谁'
  // },
  // {
  //   id: 6,
  //   content: '你是谁'
  // },
  // {
  //   id: 7,
  //   content: '你是谁'
  // },
  // {
  //   id: 8,
  //   content: '你是谁'
  // },
  // {
  //   id: 9,
  //   content: '你是谁'
  // },
  // {
  //   id: 10,
  //   content: '你是谁'
  // },
  // {
  //   id: 11,
  //   content: '你是谁'
  // },
  // {
  //   id: 12,
  //   content: '你是谁'
  // },
])
const handleSendMsg = () => {
  console.log("handleSendMsg");
  let message = Object.assign({}, {
    id: Date.now(),
    content: content.value,
  })
  messageList.value.push(message)
  content.value = ''
}
const handleKeyup = (e) => {
  console.log("e",e);
  if(e.keyCode === 13) {
    handleSendMsg()
  }
}
</script>

<style lang="scss" scoped>
  .wrapper {
    width: 50%;
    height: 400px;
    margin: auto;
    padding-top: 20px;
    overflow-y: hidden;
    .chat {
      
      background-color: antiquewhite;
      .receive {
        width: 100%;
        height: 60px;
        img {
          width: 32px;
          height: 32px;
          border-radius: 50%;
        }
      }
    }
  }
  .message-send {
    width: 50%;
    height: 80px;
    margin: auto;
  }
</style>
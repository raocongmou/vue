<template>
  <!--触发抖动事件-->
 <button id="shake" @click="jitterXY">抖动</button>
 <jitter :start.sync="beginXY" :range="{ x: 15, y: 10 }" class="form-group">
   <div class="jitter"></div>
 </jitter> 
</template>

<script>
  import Jitter from "@/components/Jitter.vue";
  import { Shake } from "@/utils/editorShake.js"
  import E from "wangeditor";
  
  export default {
    data() {
      return {
        beginXY: false,//水平垂直抖动
      }
    },
    components: {
      Jitter
    },
    mouted() {
      E.registerMenu("shake",Shake)//抖动闪烁
    },
    methods: {
      jitterXY() {
        this.beginXY = true;
      }
    }
  }
</script>

<style>
  .jitter {
    width: 100px;
    height: 100px;
    background-color: aquamarine;
  }
</style>



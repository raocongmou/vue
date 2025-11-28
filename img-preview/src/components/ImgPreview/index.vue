<template>
  <div class="img-preview">
    <div class="arrow-left arrow" @click="handlePre" v-if="showPre"></div>
    <div class="arrow-right arrow" @click="handleNext" v-if="showNext"></div>
    <div class="wrapper" ref="wrapperRef">
      <slot name="default"></slot>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
export default defineComponent({
  name: 'ImgPreview'
})
</script>
<script setup lang="ts">
import { ref } from 'vue'

const wrapperRef = ref<any>()
const posIndex = ref(0)
const showPre = ref(false)
const showNext = ref(false)
const totalDistance = ref(0)
const currentOffset = ref(0)
window.onload = () => {
  let scrollWidth: any = wrapperRef.value?.scrollWidth
  let clientWidth: any = wrapperRef.value?.clientWidth
  let scrollDistance = scrollWidth - clientWidth
  totalDistance.value = scrollDistance
  if(scrollDistance > 0) {
    showPre.value = true
  }
}

const handlePre = () => {
  posIndex.value = posIndex.value + 1
  let offsetLeft = wrapperRef.value.children[posIndex.value].offsetLeft
  currentOffset.value = offsetLeft
  wrapperRef.value.style.transform = `translateX(${-offsetLeft}px)`
  if(offsetLeft > totalDistance.value) {
    showPre.value = false
  }
  if(offsetLeft > 0) {
    showNext.value = true
  }
}

// 下一张
const handleNext = () => {
  posIndex.value = posIndex.value - 1
  let offsetLeft = wrapperRef.value.children[posIndex.value].offsetLeft
  currentOffset.value = offsetLeft
  wrapperRef.value.style.transform = `translateX(${-offsetLeft}px)`
  if(offsetLeft < totalDistance.value) {
    showPre.value = true
  }
  if(offsetLeft <= 0) {
    showNext.value = false
  }
}

</script>

<style lang="scss">
.img-preview {
  margin: 50vh auto 0 auto;
  width: 1500px;
  height: 150px;
  transform: translateY(-50%);
  position: relative;
  background: rgba(0, 0, 0, .3);
  -webkit-backdrop-filter: blur(10px);
  backdrop-filter: blur(10px);
  overflow: hidden;
  .wrapper {
    height: 150px;
    display: flex;
    transition: all 0.5s ease;
    img {
      width: 216px;
      height: 150px;
      margin-right: 15px;
      display: block;
    }
  }
}

.arrow {
  position: absolute;
  top: 50%;
  width: 25px;
  height: 25px;
  transform: translateY(-50%);
  z-index: 9;
  cursor: pointer;
  &:hover {
    opacity: 0.8;
  }
  &.arrow-left {
    left: 30px;
    background: url('@/assets/image/arrow-left.png') no-repeat center center / 100% 100%;
  }
  &.arrow-right {
    right: 30px;
    background: url('@/assets/image/arrow-right.png') no-repeat center center / 100% 100%;
  }
}
</style>

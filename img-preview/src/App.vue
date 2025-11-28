<template>
  <ImgPreview>
    <template #default>
      <template v-for="img in images" :key="img.src">
        <img :src="img.src" />
      </template>
    </template>
  </ImgPreview>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import img1 from '@assets/image/1.jpg'
import img2 from '@assets/image/2.jpg'
import img3 from '@assets/image/3.jpg'
import img4 from '@assets/image/4.jpg'
import img5 from '@assets/image/5.jpg'

const images = ref([
  {
    src: img1
  },
  {
    src: img2
  },
  {
    src: img3
  },
  {
    src: img4
  },
  {
    src: img5
  },
  {
    src: img4
  },
  {
    src: img5
  },
  {
    src: img5
  },
  {
    src: img4
  },
  {
    src: img5
  },
])
</script>

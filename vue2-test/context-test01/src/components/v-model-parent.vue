<template>
  <div>
    <v-model-son v-model="visible" />
    <span v-if="visible">652645646</span>
  </div>
</template>

<script>
  import VModelSon from './v-model-son.vue'
  export default {
    name: 'VModelParent',
    components: {VModelSon},
    data() {
      return {
        visible: true
      }
    }
  }
</script>
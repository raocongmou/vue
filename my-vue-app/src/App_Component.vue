<script setup lang="ts">
import { ref } from 'vue';
import DialogA from './components/DialogA.vue';
import DialogB from './components/DialogB.vue';
import { ElButton } from 'element-plus';

const dialogs = ref([
  { component: DialogA, name: 'DialogA' },
  { component: DialogB, name: 'DialogB' }
]);
const dialogRefs: any = ref({});

const setRefs = (el: any, name: any) => {
  if(el) {
    dialogRefs.value[name] = el
  }
}

const openDialog = (name: any) => {
  dialogRefs.value[name].show()
}

</script>

<template>
  <div>
    <ElButton @click="openDialog('DialogA')">打开弹窗 A!!!!!!!!</ElButton>
    <ElButton @click="openDialog('DialogB')">打开弹窗 B</ElButton>

    <component
      v-for="(dialog, index) in dialogs"
      :key="index"
      :is="dialog.component"
      :ref="(el) => setRefs(el, dialog.name)"
    />
  </div>
</template>
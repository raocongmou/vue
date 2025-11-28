import Vue from 'vue'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';
// import App from './v-model-test.vue'
// import App from './App.vue'
// import App from './fold-or-expand.vue'
// import App from './el-dialog-test.vue'
// import App from './el-radio-test.vue'
import App from './ExportExcel.vue'

Vue.config.productionTip = false

import { a } from './a'
const b = a 
console.log("b", b);
Vue.use(ElementUI)

new Vue({
  render: h => h(App),
}).$mount('#app')

import { createApp } from 'vue'
import 'normalize.css'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css'
import 'element-plus/dist/index.css'
// import App from './method-test.vue'
// import App from './ImageViewerSelf.vue'
// import App from './use-quill-editor.vue'
// import App from './v-on-click-outside.vue'
// import App from './views/chat/index.vue'
// import App from './PDFViewer.vue'
import App from './App.vue'
// import App from './App_Table_Draggable.vue'
// import App from './App_Multiple_Table.vue'
// import App from './App_E-commerce.vue'
// import App from './App_Component.vue'
// import App from './App_Descriptions.vue'
// import App from './App_Select.vue'
// import App from './App_Select.vue'
import loadMore from './utils/direaction'

const app = createApp(App)
app.directive('loadMore', loadMore)

app.use(Antd).mount('#app')

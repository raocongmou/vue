import 'normalize.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import Components from './components'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(Components)

app.mount('#app')

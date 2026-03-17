import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import scrollReveal from './directives/scrollReveal'
import './styles/tailwind.css'
import './styles/transitions.css'
import './styles/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.directive('scroll-reveal', scrollReveal)

app.mount('#app')

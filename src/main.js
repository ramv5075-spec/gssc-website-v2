import Vue from 'vue'
import App from './App.vue'
import router from './router'
import AOS from 'aos'
import 'aos/dist/aos.css'

Vue.config.productionTip = false

AOS.init({
  duration: 500,
  once: true,
  offset: 50,
  delay: 0
})

new Vue({
  router,
  render: h => h(App)
}).$mount('#app')

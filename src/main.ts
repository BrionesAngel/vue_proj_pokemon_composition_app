import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import { VueQueryPlugin } from '@tanstack/vue-query'

import App from './App.vue'
import router from './router'



const app = createApp(App)

// app.use(VueQueryPlugin)
VueQueryPlugin.install(app, {
    queryClientConfig: {
        defaultOptions: {
            queries: {
                // garbage collection time, after this time the data will be removed from the cache
                gcTime: 1000 * 120, // 2 minutes
                refetchOnReconnect: 'always',
            }
        }
    }
});


app.use(createPinia())
app.use(router)

app.mount('#app')

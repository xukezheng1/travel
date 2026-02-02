import { createSSRApp } from 'vue'
import App from './App'
import uviewPlus from '@/uni_modules/uview-plus'
import pinia from './store'
import '@/static/fonts/font_sgfysr5pyl/iconfont.css'

export function createApp() {
    const app = createSSRApp(App)
    app.use(uviewPlus)
    app.use(pinia)
    return {
        app
    }
}
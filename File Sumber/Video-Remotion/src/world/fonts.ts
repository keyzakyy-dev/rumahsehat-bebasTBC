import { continueRender, delayRender } from 'remotion'
import '@fontsource/grandstander/latin-500.css'
import '@fontsource/grandstander/latin-700.css'
import '@fontsource/grandstander/latin-800.css'

const fontHandle = delayRender('Memuat font')
Promise.all([500, 700, 800].map((w) => document.fonts.load(`${w} 40px Grandstander`))).then(() => continueRender(fontHandle))

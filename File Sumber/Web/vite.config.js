import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Petunjuk muat untuk hasil build: huruf judul dan isi diambil lebih awal supaya teks langsung tampil,
 * sedangkan kode Tur 3D diunduh saat jaringan sudah lengang supaya pintunya cepat terbuka.
 */
function loadHints() {
  return {
    name: 'petunjuk-muat',
    transformIndexHtml: {
      order: 'post',
      handler(_, { bundle }) {
        if (!bundle) return undefined
        const files = Object.keys(bundle)
        const tag = (attrs) => ({ tag: 'link', attrs, injectTo: 'head' })
        const fonts = files.filter((f) => /(outfit-latin-600|dm-sans-latin-400)-normal.*\.woff2$/.test(f))
        const tour = files.filter((f) => /ScrollytellingStage.*\.js$/.test(f))
        return [
          ...fonts.map((f) => tag({ rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: `/${f}` })),
          // Ditunda beberapa detik setelah halaman selesai supaya tidak berebut jaringan, dan dilewati pada mode hemat data
          {
            tag: 'script',
            injectTo: 'body',
            children: `addEventListener('load',()=>setTimeout(()=>{const n=navigator.connection;if(n&&(n.saveData||/2g|3g/.test(n.effectiveType)))return;for(const h of ${JSON.stringify(tour.map((f) => `/${f}`))}){const l=document.createElement('link');l.rel='prefetch';l.as='script';l.crossOrigin='';l.href=h;document.head.append(l)}},3500))`,
          },
        ]
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), loadHints()],
})

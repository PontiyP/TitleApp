// import { defineConfig } from 'vite'
// import electron from 'vite-plugin-electron'
//
// export default defineConfig({
//   plugins: [
//     electron([
//       {
//         // Main-Process entry file of the Electron App.
//         entry: 'electron/main.ts',
//       },
//       {
//         entry: 'electron/preload.ts',
//         onstart(options) {
//           // Notify the Renderer-Process to reload the page when the Preload-Scripts build is complete,
//           // instead of restarting the entire Electron App.
//           options.reload()
//         },
//       },
//     ]),
//   ],
// })

import { defineConfig } from 'vite'
import electron from 'vite-plugin-electron'
import { getLocalIp } from './electron/utils/getLocalIp'

export default defineConfig({
    define: {
        __WS_HOST__: JSON.stringify(getLocalIp()),
    },
    plugins: [
        electron([
            {
                entry: 'electron/main.ts',
                vite: {
                    build: {
                        rollupOptions: {
                            external: ['ws'], // 👈 это заставляет Vite НЕ обрабатывать ws
                        },
                    },
                },
            },
            {
                entry: 'electron/preload.ts',
                onstart(options) {
                    options.reload()
                },
            },

        ]),
    ],
    server: {
        host: '0.0.0.0',
        port: 5173,
    },
})

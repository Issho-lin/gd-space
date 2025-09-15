/*
 * @Author: linqibin
 * @Date: 2023-05-05 09:54:43
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-03 17:58:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import pptv from 'postcss-px-to-viewport-8-plugin'
// import { nodePolyfills } from 'vite-plugin-node-polyfills'
// import { VitePWA } from 'vite-plugin-pwa'
// import manifest from './manifest'
import { visualizer } from 'rollup-plugin-visualizer'
// import webWorkerLoader from 'rollup-plugin-web-worker-loader'
// import externalGlobals from 'rollup-plugin-external-globals'

const load_pptv: any = pptv({
  unitToConvert: 'px',
  viewportWidth: 1920,
  unitPrecision: 3,
  propList: ['*'],
  viewportUnit: 'vw',
  fontViewportUnit: 'vw',
  minPixelValue: 1,
  mediaQuery: true,
  replace: true,
  // include: [/src/],
  exclude: [/^((?!\.vw.module.less).)*$/],
  // include: [/\/src\/pages\/\/home/],
  // exclude: [/node_modules/],
  landscape: false,
})

// https://vitejs.dev/config/
export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return defineConfig({
    plugins: [
      react(),
      // VitePWA({
      //   manifest,
      //   devOptions: {
      //     enabled: true,
      //     type: 'module',
      //   },
      // }),
      visualizer() as any,
    ],
    base: '/',
    resolve: {
      alias: [
        {
          find: '@routes',
          replacement: path.resolve(__dirname, 'routes'),
        },
        {
          find: '@api',
          replacement: path.resolve(__dirname, 'src', 'api'),
        },
        {
          find: '@store',
          replacement: path.resolve(__dirname, 'src', 'store'),
        },
        {
          find: '@components',
          replacement: path.resolve(__dirname, 'src', 'components'),
        },
        {
          find: '@hooks',
          replacement: path.resolve(__dirname, 'src', 'hooks'),
        },
        {
          find: '~@',
          replacement: path.resolve(__dirname, 'src'),
        },
        {
          find: '@',
          replacement: path.resolve(__dirname, 'src'),
        },
      ],
    },
    css: {
      // modules: {},
      postcss: {
        plugins: [load_pptv],
      },
      // preprocessorOptions: {
      //   less: {
      //     strictMath: false
      //   }
      // }
    },
    server: {
      proxy: {
        '/api': {
          target: env.VITE_APP_IP,
          changeOrigin: true,
          secure: false,
          rewrite: (url: string) => url.replace(/^\/api/, ''),
          configure: (proxy) => {
            proxy.on('proxyRes', (proxyRes) => {
              proxyRes.headers['x-real-url'] = env.VITE_APP_IP
            })
          },
        },
      },
      hmr: {
        protocol: 'ws',
        host: 'localhost',
      },
    },
    build: {
      minify: 'esbuild',
      rollupOptions: {
        output: {
          manualChunks(id) {
            // 分包
            if (id.includes('node_modules')) {
              return id.toString().split('node_modules/')[1].split('/')[0].toString()
            }
            if (id.includes('/routes/')) {
              return 'routes'
            }
            if (id.includes('/src/router/')) {
              console.log(id)
              return 'router'
            }
            if (id.includes('/src/locales/')) {
              return 'locales'
            }
            if (id.includes('/src/api/')) {
              return 'api'
            }
            if (id.includes('/src/hooks/')) {
              return 'hooks'
            }
            if (id.includes('/src/components/')) {
              return 'components'
            }
          },
          chunkFileNames: (chunkInfo) => {
            const facadeModuleId = chunkInfo.facadeModuleId
              ? chunkInfo.facadeModuleId.split('/')
              : []
            const fileName = facadeModuleId[facadeModuleId.length - 2] || '[name]'
            return `js/${fileName}/[name].[hash].js`
          },
        },
      },
      // sourcemap: true
    },
    esbuild: {
      drop: env.VITE_APP_ENV !== 'local' ? ['console', 'debugger'] : [],
    },
  })
}

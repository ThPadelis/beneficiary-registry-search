import { fileURLToPath, URL } from 'node:url';

import { PrimeVueResolver } from '@primevue/auto-import-resolver';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';

export default defineConfig({
    optimizeDeps: { noDiscovery: true },
    plugins: [vue(), Components({ resolvers: [PrimeVueResolver()] })],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    server: {
        proxy: {
            '/pocketbase': {
                target: 'http://localhost:8088',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/pocketbase/, '')
            }
        }
    },
    css: {
        preprocessorOptions: {
            scss: {
                api: 'modern-compiler'
            }
        }
    }
});

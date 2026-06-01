import { defineConfig } from 'vite'

export default defineConfig({
     server: {
        proxy: {
            '/auth': 'http://localhost:3000',
            '/vault-items': 'http://localhost:3000',
            '/folders': 'http://localhost:3000',
            '/files': 'http://localhost:3000',
        }
    },
    preview: {
        port: 4173,
    }
})
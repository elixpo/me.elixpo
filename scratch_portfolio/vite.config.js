import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  html: {
    cspNonce: 'Q5KjxMTSPjA86zdkOoBlX7yhz+LT8OBzAzfnok/8sDo=',
  }
})

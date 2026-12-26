import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { contactApi } from './scripts/contact-api.mjs'

export default defineConfig({
  plugins: [react(), contactApi()],
})

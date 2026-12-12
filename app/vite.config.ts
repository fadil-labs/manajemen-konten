import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Project Supabase KontenOps (region ap-southeast-1).
// URL + anon/publishable key aman dipublikasikan: data dijaga RLS
// (lihat supabase/schema.sql). Env Vercel bisa menimpa nilai ini.
const SUPABASE_URL = process.env.VITE_SUPABASE_URL ?? 'https://wkopssdnfxfyageyktqq.supabase.co'
const SUPABASE_KEY =
  process.env.VITE_SUPABASE_ANON_KEY ??
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indrb3Bzc2RuZnhmeWFnZXlrdHFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcwOTMzNTUsImV4cCI6MjExMjY2OTM1NX0.USVstzf6-q-xBPx-OLXUTWlrtYibdi46YE4NAQsiYo8'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    'import.meta.env.VITE_SUPABASE_URL': JSON.stringify(SUPABASE_URL),
    'import.meta.env.VITE_SUPABASE_ANON_KEY': JSON.stringify(SUPABASE_KEY),
  },
  build: {
    // supabase-js cukup besar; pisahkan agar cache browser tidak terbuang
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
          supabase: ['@supabase/supabase-js'],
          // tesseract hanya diunduh saat pengguna menjalankan OCR (impor dinamis
          // di lib/ocr.ts) — jangan biarkan masuk bundel utama
          ocr: ['tesseract.js'],
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    cors: true,
  },
})

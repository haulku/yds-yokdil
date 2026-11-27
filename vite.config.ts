import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Göreli yollar: uygulama alt klasörden de (ör. GitHub Pages) açılabilsin.
  base: './',
  plugins: [react(), tailwindcss()],
  server: { port: 5173, open: true },
});

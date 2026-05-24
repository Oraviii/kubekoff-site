import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path'; // Импортируем 'path'

export default defineConfig({
  base: '/kubekoff-site/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), // Настраиваем алиас '@' на папку 'src'
    },
  },
  server: {
    host: true, // Позволяет Vite быть доступным из сети (например, в Docker)
    port: 5173, // Порт по умолчанию для Vite
  },
});

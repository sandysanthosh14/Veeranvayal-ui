import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';

export default defineConfig({
  plugins: [react({ jsxImportSource: '@i18n' }), tailwindcss()],
  resolve: { alias: { '@i18n': path.resolve(import.meta.dirname, 'src/i18n') } },
});

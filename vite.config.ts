// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tsconfigPaths from 'vite-tsconfig-paths'; // <-- ADD THIS IMPORT

// https://vitejs.dev/config/
export default defineConfig({
  // Add the plugin here:
  plugins: [react(), tsconfigPaths()], 
});
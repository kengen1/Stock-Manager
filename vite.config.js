import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Existing .env uses REACT_APP_API_KEY (Create React App naming); keep it working.
  envPrefix: ['VITE_', 'REACT_APP_'],
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});

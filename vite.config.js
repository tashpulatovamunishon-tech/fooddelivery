import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // `npm run build` writes to dist/ — don't let that reload the dev page
    watch: { ignored: ['**/dist/**'] },
  },
});

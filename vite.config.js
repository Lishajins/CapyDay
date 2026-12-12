import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function injectPrecachePlugin() {
  return {
    name: 'capyday-sw-precache',
    closeBundle() {
      const distDir = path.resolve(process.cwd(), 'dist');
      const swPath = path.join(distDir, 'sw.js');
      if (!fs.existsSync(swPath)) return;

      const urls = new Set(['/']);
      function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
          } else {
            const rel = '/' + path.relative(distDir, full).replace(/\\/g, '/');
            if (rel !== '/sw.js') {
              urls.add(rel);
            }
          }
        }
      }
      walk(distDir);

      const buildVersion = Date.now().toString(36);
      let swContent = fs.readFileSync(swPath, 'utf8');
      swContent = swContent
        .replace('__CACHE_VERSION__', buildVersion)
        .replace('["__PRECACHE_URLS__"]', JSON.stringify([...urls]));
      fs.writeFileSync(swPath, swContent, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), injectPrecachePlugin()],
});

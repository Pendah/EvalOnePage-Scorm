import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import fs from 'fs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),

    /**
     * Plugin : sert scormdriver.js comme fichier global.
     * - En dev  : accessible via /scormdriver.js grâce au middleware
     * - En build: copié à la racine du dossier dist/
     */
    {
      name: 'scormdriver-global',

      // Dev : servir le fichier depuis src/services/scorm/
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === '/scormdriver.js') {
            const filePath = resolve(__dirname, 'src/services/scorm/scormdriver.js');
            if (fs.existsSync(filePath)) {
              res.setHeader('Content-Type', 'application/javascript');
              res.end(fs.readFileSync(filePath));
              return;
            }
          }
          next();
        });
      },

      // Build : émettre le fichier à la racine du bundle
      generateBundle() {
        const filePath = resolve(__dirname, 'src/services/scorm/scormdriver.js');
        if (fs.existsSync(filePath)) {
          this.emitFile({
            type: 'asset',
            fileName: 'scormdriver.js',
            source: fs.readFileSync(filePath),
          });
        } else {
          console.warn('[vite] scormdriver.js introuvable dans src/services/scorm/');
        }
      },
    },
  ],
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
})

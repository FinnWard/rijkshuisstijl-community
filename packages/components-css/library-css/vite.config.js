import { collectOverviews } from '@rijkshuisstijl-community/build-utils-css/collect-overviews';
import path from 'node:path';
import { defineConfig } from 'vite';

// Importer to handle webpack-style ~ prefix in Sass imports
// Based on https://github.com/nl-design-system/utrecht/blob/main/packages/build-utils-css/src/index.mjs
const webpackStyleImporter = {
  findFileUrl(url) {
    // Handle ~ imports
    if (url.startsWith('~')) {
      const normalizedUrl = url.slice(1); // Remove the ~ prefix
      try {
        // Resolve from node_modules
        const resolvedPath = path.resolve('node_modules', normalizedUrl);
        return new URL(`file://${resolvedPath}`);
      } catch {
        console.warn(`Warning: Could not resolve ${url}`);
        return null;
      }
    }
    // Let Sass handle regular imports
    return null;
  },
};

// Aggregate the component-overview.json files of all CSS component packages into
// dist/component-overviews.json, both for `vite build` and (on every rebuild) `vite build --watch`.
const collectOverviewsPlugin = () => ({
  name: 'collect-component-overviews',
  async writeBundle() {
    await collectOverviews(__dirname);
  },
});

export default defineConfig({
  plugins: [collectOverviewsPlugin()],
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        loadPaths: ['node_modules'],
        importers: [webpackStyleImporter],
      },
    },
  },
  build: {
    outDir: path.resolve(__dirname, 'dist'), // Output folder for compiled CSS
    rollupOptions: {
      input: path.resolve(__dirname, 'index.scss'), // Entry point for SCSS
      output: {
        // Disable JS output and ensure only CSS is generated
        format: 'es',
        assetFileNames: 'index.css', // Ensure the CSS file gets the correct name
      },
    },
    cssCodeSplit: false, // Avoid splitting the CSS file into multiple parts
  },
});

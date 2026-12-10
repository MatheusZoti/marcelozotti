// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://marcelozotti.com.br', // domínio oficial (URLs canônicas, sitemap e Open Graph)
  compressHTML: true,
  build: { inlineStylesheets: 'auto' },
});

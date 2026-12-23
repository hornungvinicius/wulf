import { defineConfig } from 'astro/config';
export default defineConfig({ site: 'https://www.wulf.com.br', trailingSlash: 'ignore', build: { format: 'directory', inlineStylesheets: 'always' } });

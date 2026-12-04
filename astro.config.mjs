import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://nhemchan.me',
  integrations: [tailwind()],
  output: 'static'
});

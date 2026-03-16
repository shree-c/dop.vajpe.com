// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE ?? 'https://dop.vajpe.com',
  base: process.env.BASE_PATH ?? '/',
});

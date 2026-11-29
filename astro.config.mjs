// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Served from GitHub Pages at kiraboibrahim.github.io/gamba-group for now.
// For a custom domain, set SITE_URL to it and BASE_PATH to '/' (and add public/CNAME).
const site = process.env.SITE_URL ?? 'https://kiraboibrahim.github.io';
const base = process.env.BASE_PATH ?? '/gamba-group';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});

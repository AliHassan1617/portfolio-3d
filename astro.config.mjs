import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const isGithubActions = process.env.GITHUB_ACTIONS === 'true';

export default defineConfig({
  site: isGithubActions ? 'https://alihassan1617.github.io/portfolio-3d/' : 'https://portfolio-alihassan.vercel.app',
  base: isGithubActions ? '/portfolio-3d/' : '/',
  output: 'static',
  integrations: [sitemap()]
});

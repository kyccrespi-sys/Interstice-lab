// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

// Change this to your real address once your domain is connected.
export default defineConfig({
  site: 'https://intersticelab.com',
  integrations: [mdx()],
});
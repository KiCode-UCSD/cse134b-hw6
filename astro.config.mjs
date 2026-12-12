// @ts-check
import { defineConfig, envField } from 'astro/config';
import { loadEnv } from "vite";
import mdx from '@astrojs/mdx';

//const { SECRET_NEWSAPIKEY } = loadEnv(process.env.NODE_ENV, process.cwd(), "");


// https://astro.build/config
export default defineConfig({
  integrations: [mdx()],
  env: {
    schema: {
      API_URL: envField.string({ context: "client", access: "public", optional: true }),
      PORT: envField.number({ context: "server", access: "public", default: 4321 }),
      API_SECRET: envField.string({ context: "server", access: "secret" }),
    }
  }
});

import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

// DB and MEDIA are defined in cloudflare.config.ts. Local dev emulates both in .cloudflare/state/.
export default defineConfig({
  output: "server", // edits show up without a rebuild
  adapter: cloudflare(),
  redirects: { "/tag/[slug]": "/tags/[slug]" }, // EmDash menus link to /tag, the Hugo site used /tags
  devToolbar: { enabled: false }, // it covers page content on phones
  integrations: [
    react(), // powers the admin
    emdash({
      database: d1({ binding: "DB" }),
      storage: r2({ binding: "MEDIA" }),
    }),
  ],
});

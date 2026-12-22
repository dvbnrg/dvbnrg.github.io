import node from "@astrojs/node";
import react from "@astrojs/react";
import { defineConfig } from "astro/config";
import emdash, { local } from "emdash/astro";
import { sqlite } from "emdash/db";

// Content lives in SQLite (data.db) and uploads/. Both are git-ignored, so back them up.
export default defineConfig({
  output: "server", // edits show up without a rebuild
  adapter: node({ mode: "standalone" }),
  redirects: { "/tag/[slug]": "/tags/[slug]" }, // EmDash menus link to /tag, the Hugo site used /tags
  devToolbar: { enabled: false }, // it covers page content on phones
  integrations: [
    react(), // powers the admin
    emdash({
      database: sqlite({ url: "file:./data.db" }),
      storage: local({ directory: "./uploads", baseUrl: "/_emdash/api/media/file" }),
    }),
  ],
});

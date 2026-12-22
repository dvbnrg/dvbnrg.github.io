import { bindings, defineConfig, triggers } from "cf/config";

// Cloudflare resources for the blog. The first deploy creates them.
// Keep the names stable: later deploys reconnect to the same data by name.
export default defineConfig({
  worker: {
    name: "dvbnrg-blog",
    compatibilityDate: "2026-07-01",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "./src/worker.ts",
    triggers: [triggers.scheduled({ schedule: "* * * * *" })], // scheduled posts and maintenance
    env: {
      DB: bindings.d1({ name: "dvbnrg-blog" }), // content
      MEDIA: bindings.r2({ name: "dvbnrg-blog-media" }), // uploads
    },
  },
});

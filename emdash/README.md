# Editable blog (EmDash)

The blog rebuilt on [Astro](https://astro.build) and [EmDash](https://docs.emdashcms.com), so posts, pages, tags, the menu and site settings are edited in a browser. It runs beside the Hugo site in the repo root and does not touch it or its deployment.

## Run it locally

Needs Node 22.16 or newer.

```bash
npm install
npm run dev
```

- Site: http://localhost:4321
- Admin: http://localhost:4321/_emdash/admin (the first visit runs setup and creates your account with a passkey)

In the setup wizard, keep **Sample content** selected: that is the copy of the Hugo content in `seed/seed.json`. Until setup is done, only the home page works.

Local content lives in `.cloudflare/state/`, which emulates Cloudflare's database and storage and is git-ignored. To start over, stop the server and delete that folder. Local edits never reach the live site.

## Where to edit what

| Change | In the admin |
| --- | --- |
| Posts, dates, tags | Posts |
| About, home page intro, new pages | Pages |
| Name, tagline, GitHub link | Settings |
| Navigation | Menus |

Layout is in `src/layouts`, routes in `src/pages`, and colors in `src/styles/site.css`.

## Deploy to Cloudflare

The site runs as a Worker, with content in D1 and uploads in R2. Resources are listed in `cloudflare.config.ts`, and the first deploy creates them. R2 must be enabled on the account first.

1. Pick the address before you start. Passkeys only work on the domain where setup ran. For your own domain, it must already be on Cloudflare: add `domains: ["blog.example.com"]` under `worker` in `cloudflare.config.ts`.
2. Sign in and deploy:
   ```bash
   npx cf auth login
   npm run deploy
   ```
3. Open `/_emdash/admin` on that address **right away** and finish setup with **Sample content**. Until you do, anyone who finds the page can claim the admin account.
4. Set the "Hello, world" date back to December 1, 2026 with **Publication date** in its sidebar.
5. The site starts in staging, hidden from search engines. Go live from **Settings** when you're ready.

The Workers Free plan allows 10 ms of CPU time per request. If pages or the admin fail with CPU errors, move to the paid plan.

`https://dvbnrg.github.io` can't point at Cloudflare. After the switch, it can redirect to the new address.

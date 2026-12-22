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

In the setup wizard, keep **Sample content** selected: that is the copy of the Hugo content in `seed/seed.json`. Until setup is done, only the home page works. After that, content lives in `data.db` and `uploads/`, which are git-ignored. To start over, stop the server and delete them.

## Where to edit what

| Change | In the admin |
| --- | --- |
| Posts, dates, tags | Posts |
| About, home page intro, new pages | Pages |
| Name, tagline, GitHub link | Settings |
| Navigation | Menus |

Layout is in `src/layouts`, routes in `src/pages`, and colors in `src/styles/site.css`.

## Before going live

- GitHub Pages can't run this, because EmDash needs a server. Use a [Node host with a persistent disk](https://docs.emdashcms.com/deployment/nodejs/) or [Cloudflare](https://docs.emdashcms.com/deployment/cloudflare/), which needs a different adapter, database and storage in `astro.config.mjs`.
- Set `EMDASH_SITE_URL` (setup refuses to run without it) and `EMDASH_ENCRYPTION_KEY` on the host, and back up `data.db` and `uploads/`.
- Create the admin account right after the first deploy.
- The import stamps posts with today's date. Set "Hello, world" back to December 1, 2026 with **Publication date** in its sidebar.

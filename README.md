# dvbnrg.github.io

Personal site built with [Hugo](https://gohugo.io), the [Mana theme](https://github.com/Livour/hugo-mana-theme), and published to GitHub Pages.

Clone with submodules: `git clone --recurse-submodules <repo>` (or run `git submodule update --init` after cloning).

## Local development

Requires Hugo extended v0.160.0 (the version CI pins). Newer Hugo releases remove `.Site.Languages`, which the Mana theme still uses.

```bash
hugo server -D      # live reload at http://localhost:1313/
hugo --gc --minify  # production build into ./public
```

## Writing

```bash
hugo new posts/my-post.md   # creates a draft
```

Set `draft: false` when a post is ready. Pages live in `content/`. The look comes from the [Mana theme](https://github.com/Livour/hugo-mana-theme), a git submodule in `themes/mana/`. Site settings are in `hugo.toml`.

## Deployment

Pushes to `main` run `.github/workflows/hugo.yml`, which builds the site and deploys it to GitHub Pages.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

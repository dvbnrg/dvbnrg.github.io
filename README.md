# dvbnrg.github.io

Personal site built with [Hugo](https://gohugo.io) and published to GitHub Pages.

## Local development

Requires Hugo extended v0.171.0 or newer.

```bash
hugo server -D      # live reload at http://localhost:1313/
hugo --gc --minify  # production build into ./public
```

## Writing

```bash
hugo new posts/my-post.md   # creates a draft
```

Set `draft: false` when a post is ready. Pages live in `content/`, templates in `layouts/`, CSS in `assets/css/`.

## Deployment

Pushes to `main` run `.github/workflows/hugo.yml`, which builds the site and deploys it to GitHub Pages.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

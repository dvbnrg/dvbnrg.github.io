---
title: "Hello, world"
date: 2026-12-01T00:00:00Z
description: "How this site is built and how to publish to it."
tags: ["meta", "hugo"]
draft: false
---

This site is built with [Hugo](https://gohugo.io), a fast static site generator written in Go. The source lives in this repo, and GitHub Actions builds and publishes it to GitHub Pages on every push to `main`.

## How it works

- Content is Markdown in `content/`.
- Page templates are in `layouts/`.
- Styles are in `assets/css/`.
- The workflow in `.github/workflows/hugo.yml` does the build and deploy.

## Writing a new post

```bash
hugo new posts/my-post.md
```

New posts start as drafts. Set `draft: false` when one is ready to publish.

Pushes to `main` rebuild and redeploy the whole site.

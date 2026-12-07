# [syedtaha22.github.io](https://syedtaha22.github.io)

Source for my personal website. Built with Next.js (App Router, static export) and plain CSS, hosted on GitHub Pages.

## Layout

- `app/`: routes (`/`, `/projects`, `/meridian`) and `globals.css`
- `components/`: `Navbar`, `Tabs`, `ProjectCarousel`, `RepoList`, the chess board and other UI
- `lib/`: project and CV data, markdown rendering, terrain background
- `public/`: images, favicons, CV PDF and `robots.txt`

## Development

```
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to out/
```

## Deploying

Pushes to `main` build and publish `out/` through `.github/workflows/deploy.yml`. In the repo settings, Pages must use "GitHub Actions" as its source.

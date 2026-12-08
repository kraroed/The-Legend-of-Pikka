# The Legend of Pikka

A cross-platform 2.5D woodland action-adventure game for mobile and desktop browsers.

## Play

The web edition is being deployed with GitHub Pages. Once Pages is enabled for GitHub Actions, the game will be available at:

**https://kraroed.github.io/The-Legend-of-Pikka/**

## Web edition

The playable browser port uses Three.js, JavaScript modules, Web Audio, responsive touch controls, and Progressive Web App support. It is designed for iPhone, Android, and desktop browsers. See [README-WEB.md](README-WEB.md) for local setup, controls, features, and deployment details.

## Original Swift source

The original Swift/SceneKit source archive supplied for the project remains the reference for the web port. The current repository's primary implementation is the web edition; the original Swift files have not yet been committed as a separate archive.

## Deployment

GitHub Actions validates the web JavaScript and deploys the site to GitHub Pages when changes are pushed to `main`. Configure repository Settings → Pages → Build and deployment → Source: **GitHub Actions**.

# The Legend of Pikka — Web Edition

**Story and characters:** You play as **Knot**, the woodland hero. **Princess Pikka** is the princess Knot's adventure is about. The game title remains *The Legend of Pikka*.

A cross-platform, browser-playable 2.5D woodland action-adventure prototype based on the original Swift/SceneKit game design.

## Run locally

Serve this folder over HTTP (service workers require localhost or HTTPS):

```bash
python3 -m http.server 8080
```

Open http://localhost:8080.

## Controls

- Mobile: virtual joystick, **A** to slash, **B** to throw an acorn boomerang.
- Desktop: WASD or arrow keys to move, Space to slash, B to throw, Escape to pause.
- Walk through the edge openings to move between rooms.

## Game content

Nine connected rooms: Starting Meadow, Forest Maze, Ancient Ruins, Beetle Clearing, Crow Territory, Woodland Shrine, Hidden Grove, Mini-Boss Clearing, and Shannon's Nest. Includes beetle and crow enemies, collectible hearts and nuts, an Elvish Sword upgrade, a boomerang, and a multi-phase Shannon boss encounter.

## Technology

Three.js (loaded from jsDelivr), JavaScript modules, Web Audio API, responsive touch controls, and a Progressive Web App manifest/service worker. No Xcode or native SDK is required.

## Deploy

The workflow at `.github/workflows/pages.yml` validates the JavaScript and deploys the site to GitHub Pages on pushes to `main`. In repository Settings → Pages, ensure the source is set to **GitHub Actions**. Once enabled, the site will be available at:

`https://kraroed.github.io/The-Legend-of-Pikka/`

## Status

This is the first playable web port/prototype. It preserves the original room names, Knot's health/nuts, sword and boomerang combat, collectible progression, enemy types, and Shannon boss concept. It is not yet a feature-for-feature parity port of every SceneKit animation, attack, audio cue, or cutscene. Mobile Safari and Android Chrome device testing is still required.

# The Legend of Pikka

An original woodland fantasy action-adventure for mobile and desktop browsers.

## Play

[Open the GitHub Pages build](https://kraroed.github.io/The-Legend-of-Pikka/)

## Project canon and artwork

- **[Game Bible & Development Canon](docs/GAME_BIBLE.md)** — living record of the story, characters, world factions, visual direction, gameplay, controls, items, upgrades, progression, implementation links, and decisions.
- **[Rendered Artwork Archive](assets/rendered/README.md)** — permanent repository home for generated and approved imagery, with asset naming and versioning rules.

The game bible distinguishes agreed canon from prototype behavior and unapproved proposals. Update it when a design change is explicitly agreed.

## Current web implementation

The active browser prototype is a Canvas 2D game:
- Entry point: `index.html`
- Gameplay: `src/pixel-game.js`
- Legacy Knot sprite sheet: `assets/knot-sprites.svg`
- Styles: `styles.css`
- Offline caching: `service-worker.js`

The current in-game artwork is still prototype quality and is not the final approved visual set. Rendered reference artwork is archived under `assets/rendered/`; production assets must be reviewed and linked in the game bible before integration.

## Deployment

GitHub Actions validates the web JavaScript and deploys to GitHub Pages when changes are pushed to `main`. A successful deployment confirms publication, not visual quality or real-device behavior.

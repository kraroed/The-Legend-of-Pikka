# Rendered artwork archive

This folder is the permanent in-repository archive for generated, commissioned, and approved visual references for **The Legend of Pikka**.

## Rules

1. Keep original rendered outputs here. Do not overwrite an approved image when making revisions; add a new versioned file.
2. A rendered concept is not automatically an approved in-game asset. Record its status in `docs/GAME_BIBLE.md` and in the asset manifest below.
3. Do not silently redesign established characters. Changes to character identity, silhouette, clothing, palette, proportions, or role require agreement and a canon-document update.
4. Keep source renders at their original resolution and quality. Engine-ready sprite sheets, atlases, optimized images, and derived crops belong beside the source or in the runtime asset folder, with a clear link back to the source render.
5. Use descriptive, stable filenames. Suggested pattern: `subject-purpose-version-status.ext` (for example, `knot-four-direction-sprite-sheet-v01-review.png`).
6. Prefer lossless PNG for pixel art and sprite sheets. Keep SVG only when vector source is intentional. Never use JPEG for pixel-art masters.
7. Record frame size, row/column layout, direction order, animation names, transparent-background expectations, and any crop/padding rules for every sprite sheet.
9. The current art standard is polished, high-detail sprite art based on the clean, clear Knot reference: crisp contours, rich dimensional shading, expressive faces, readable silhouettes, and consistent rendering across every asset. Do not force assets into a low-resolution SNES/16-bit look.
8. Do not delete old approved art. Mark it superseded and link to the replacement.

## Suggested organization

- `characters/` — Knot, Princess Pikka, named NPCs, enemies, bosses, portraits, expressions, animation sheets.
- `environments/` — biome concepts, tilesets, terrain, buildings, props, backgrounds, lighting references.
- `items/` — weapons, tools, collectibles, quest objects, upgrades, inventory icons.
- `ui/` — HUD, menus, dialogue frames, icons, maps, typography treatments.
- `concepts/` — mood boards, composition studies, exploratory renders not yet approved.

These are organizational categories; create subfolders as needed. The master design record is [../..//docs/GAME_BIBLE.md](../../docs/GAME_BIBLE.md).

## Asset manifest

| Asset ID | File | Subject / connection | Status |
|---|---|---|---|
| ART-KNOT-003 | Intended repo path: `characters/knot-animation-concept-sheet-v01-original.png` (binary not yet committed) | Expanded Knot animation concept: four-direction walk/idle, directional sword attacks, hurt, jump, item use, celebrate, defeat, expressions, turnarounds, equipment motifs | Concept reference only; original 1536×1024 RGBA PNG with alpha preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Animation Concept Sheet v01(1).png`. GitHub binary copy remains outstanding; do not treat as engine-ready. |
| ART-KNOT-004 | Intended repo path: `characters/knot-four-direction-animation-sheet-v02.png` (binary not yet committed) | Focused 4-column × 12-row Knot atlas concept: 4 idle rows (front/left/right/rear), 4 walking rows (front/left/right/rear), and 4 wooden-sword attack rows in the same direction order; 4 frames per row | Concept atlas for review only; original 1024×1536 RGBA PNG with transparent background preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Four-Direction Animation Sheet v02.png`. GitHub binary copy remains outstanding. Inspection shows some character artwork touches or crosses the nominal 256×128 cell boundaries, so the grid is not safe for direct frame slicing or runtime use. |
| ART-KNOT-005 | Intended repo path: `concepts/knot-animation-exploration-sheet-v03.png` (binary not yet committed) | Knot animation exploration: idle, walking, sword attack, and hurt/damage poses across four labeled directions, retaining the copper outfit and wooden sword | Reference only; original 1536×1024 RGBA PNG preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Animation Exploration Sheet v03.png`. It contains a visible brown backdrop treatment and embedded labels; RGBA mode does not make it a clean transparent atlas. Cell boundaries/pivots are unverified. GitHub binary copy remains outstanding; do not use at runtime. |
| ART-KNOT-006 | Intended repo path: `concepts/knot-idle-direction-study-v04.png` (binary not yet committed) | Knot idle direction study: front, left, right, and rear views in canonical copper outfit | Reference only; original 1536×1024 RGB PNG preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Idle Direction Study v04.png`. Checkerboard is baked into RGB pixels (no alpha channel); idle poses vary too little to form a production cycle. Do not slice or use at runtime. GitHub binary copy remains outstanding. |
| ART-KNOT-007 | Intended repo path: `concepts/knot-multi-animation-exploration-sheet-v05.png` (binary not yet committed) | Broad Knot animation overview covering idle, walk, run, wooden-sword attack, hurt, jump, and item use across labeled directions | Reference only; original 1536×1024 RGBA PNG preserved in ChatGPT Library at `/The Legend of Pikka/Rendered Artwork/Knot Multi-Animation Exploration Sheet v05.png`. Dense labels and broad overview layout are not suitable for slicing; backdrop transparency and frame boundaries are unverified. GitHub binary copy remains outstanding. |
| ART-KNOT-001 | `../knot-sprites.svg` | Knot prototype sprite sheet; 40×40 cells, 4 columns × 4 rows; rows down, left, right, up; reddish copper tunic and cap | Current prototype palette; **not approved as final art** |
| ART-KNOT-002 | `characters/knot-sprite-sheet-v01-green-superseded.svg` | Previous green-clad Knot sheet, retained to preserve the design history | Superseded; do not use for new game art |

Add every new render here and in the corresponding section of the game bible. Keep generated concept art distinct from production sprite sheets. The newly selected Knot reference establishes the quality direction; it is a visual target, not yet an engine-ready animation sheet.

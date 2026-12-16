# Ironhold: Command

A sci-fi RTS for iPad, touch, mouse and controller (three.js r128).

## Layout
- `index.html` - page and UI markup
- `css/style.css` - all styling
- `js/` - game code, loaded in order (plain scripts, shared scope):
  - `01-core` data and scene
  - `02-models-vehicles` model helpers and vehicles
  - `03-models-units` aircraft and soldiers
  - `04-state-pads` game state, base platforms and pads
  - `05-combat-production` entities, fx, combat, projectiles, production
  - `06-ai-world` enemy AI, orbital, supply, fog, game flow
  - `07-input-ui` selection, input, panels
  - `08-viewer-loop` model viewer and main loop
  - `09-controller` controller and radial wheel
- `ASSET_PIPELINE.md` - notes on the model pipeline

Order matters: a file can use things defined in earlier files.

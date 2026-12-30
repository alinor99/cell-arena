# Cell Arena

A 2D cell-eater / growth-arena web game deployed on Cloudflare Workers.

## Mechanics
- **4000 × 4000 World & Dynamic Camera**: Smoothly damped camera follow that gradually zooms out as your cell grows (`1.15×` down to `0.27×`).
- **Area-Based Growth & 12% Margin**: Eating pellets and smaller cells uses $R_{\text{new}} = \sqrt{R_{\text{player}}^2 + R_{\text{target}}^2}$, requiring a `1.12×` radius advantage to consume another cell.
- **Speed vs. Size Tradeoff & Boost**: Larger cells decelerate progressively. Steer with mouse, touch, or WASD/Arrow keys; press `Space` or left-click to eject a tiny spore for a speed burst.
- **Navigation Aids**: Subtle sector grid, parallax starfield, and a corner radar minimap showing your viewport, nutrient hotspots, and color-coded bot blips.
- **AI Bots**: 26 autonomous bots using flee, chase, and graze/wander states.

## Development & Deployment

```bash
npm install
npm run dev      # Local dev server (cf dev)
npm run build    # Build static assets & Worker (cf build)
npm run deploy   # Deploy to Cloudflare Workers (cf deploy)
```

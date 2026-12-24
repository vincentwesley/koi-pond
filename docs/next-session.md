> Update at the end of any session that changed state. Keep it lean.

## Status
- Status: Shipped
- Updated: 2026-12-25
- This session (24 Dec, builder): the open draft (#7 cover) and Dependabot #1 are now one draft, so Vin merges once. Same draft: a ten-second clip at the top of the README (docs/screenshots/demo.webp, 297 KB, recorded by scripts/demo-clip.mjs from the local build; WebP because the same clip as a GIF is over 2 MB). Also (25 Dec): the README opens with the live link, the stage and a picture; the site asks browsers to always use HTTPS. Dependabot now follows house's preset (monthly, one group, a week's wait after a release).
- Earlier: cover picture docs/screenshots/koi-pond.jpg (1280x800, local build) in the README and a new .devpulse.json, so the DevPulse hub has a cover and live link (docs only). Bug hunt the same day: no real bugs.
- Next step: optional: listen to the ambience once and tune the gains by ear.
- Waiting on Vin: merge the cover draft and Dependabot #1.

Continue work on **Koi Pond** (public repo github.com/vincentwesley/koi-pond, live at https://vincentwesley.github.io/koi-pond/ via gh-pages).
Finish pass done 2026-10-26: typecheck, unit tests (16), e2e + axe (one spec at a time) and build green; screenshots read. Only do what the owner asks.

## Before anything
1. Path: `C:\Coding Projects\koi-pond`. Read this file and `CLAUDE.md`.
2. Node 24 (`.nvmrc`).

## How to work here
- Commit locally with the vincentwesley noreply identity; run `_house/check-identity.sh` before any push. No visibility change without the owner's OK.
- Checks: `npm run typecheck && npm test && npm run build`, then `npm run e2e` (builds, runs one spec at a time with `--workers=1`) and `npm run shots`. Headless only, one browser run at a time.
- Deploy: by itself. A merge into `main` runs `.github/workflows/deploy.yml`, which builds with `--base=/koi-pond/` and puts `dist/` on the `gh-pages` branch (Settings > Pages keeps serving that branch). Never move the URL (the portfolio CSP allow-lists `https://vincentwesley.github.io`). GH Pages ignores `public/_headers`.
- No CI (Actions minutes are limited): verify locally.

## Current state
- Deployed (2026-10-26) is the finish pass; the identity revamp below is committed on local `main` and NOT pushed/deployed (awaiting owner OK).
- Revamp (so it does not read as a copy of the reference pond): mood engine (clock + season, `?time=`/`?season=` overrides), sandy floor with river stones and sky/moon reflection, ink-outline koi with butterfly fins and new varieties, lotus leaves, seasonal dressing, fireflies, visible food pellets, mood-driven audio ambience.
- Standalone page and `?embed=1` unchanged in behaviour (DPR cap 1.5 embed, pause hidden/off-screen, reduced motion = one still frame, `touch-action: pan-y`, WebGL2 fallback message, packed-RGBA8 ripple fallback, context restore).
- Seasons use the northern-hemisphere calendar.

## Known gaps / ideas
1. Owner step: OK to push `main` and redeploy gh-pages (build with `--base=/koi-pond/`, publish `dist/` to `gh-pages`).
2. Audio ambience (crickets, wind, water) has never been listened to; tune gains by ear.
3. `e2e/mood.spec.ts` night+winter test is slow on software GL and flaked once under load.
- 2026-11-16: Vin's Atelier draggable logo + sign-off added in the footer credits (branch `vin-atelier-brand`, local, not pushed); spec `e2e/logo.spec.ts`.
- 2026-11-17: re-copied kit tokens.css per UPGRADING.md (credits.css still older kit; needs markup change to upgrade).
- 2026-11-17: logo spec waits for the --logo-x transition before measuring (15s polls).
- 2026-11-18: credits.css upgraded to kit (UPGRADING.md step 6); fireflies now styled in CSS, no inline style attrs.
- 2026-11-18: DEPLOYED main d59885d to gh-pages (c1e1ad1; built with --base=/koi-pond/, pushed as fast-forward). Live + ?embed=1 verified. Rollback: republish gh-pages 6d4e902 content.
- 2026-11-18: tail fix: the tail root starts inside the body with a real stem width (scene.ts) and the tail fin shape is wider at the root (shaders.ts finShape), so the butterfly tail no longer floats detached behind the fish. e2e 29/29: `axe clean light` now waits for the pills to finish fading to the light colour (on software GL the 0.2s fade ran late and axe measured mid-fade; the real colours were always fine).

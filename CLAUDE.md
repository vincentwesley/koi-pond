# Koi Pond

Interactive WebGL2 koi pond (standalone page + `?embed=1` canvas-only mode). Follows `../CLAUDE.md` house rules.

- Stack: Vite + TypeScript, raw WebGL2 (no three.js), no runtime deps, no network calls.
- Code: `src/spine.ts` (koi motion, pure), `src/ripple.ts` (CPU reference of the ripple step), `src/scene.ts` (pond contents + geometry), `src/renderer.ts` (GL passes), `src/shaders.ts` (all GLSL), `src/audio.ts` (WebAudio, off by default), `src/main.ts` (page wiring).
- Checks: `npm run typecheck`, `npm test`, `npm run build`, then `npm run shots` (headless, writes `qa-output/`).
- Reference look only: koi-pond-play.vercel.app. Never copy its code or shaders.
- Read `docs/next-session.md` first.

## Progress notes (every session)

Before a session ends, update `docs/next-session.md`. Both of Vin's Claude accounts start from it, and his project tracker is synced from it each day. Keep a `## Status` section at the top of that file with these five lines, current and short:

- Status: one of Next, Planning, Building, In review, Shipped, Paused
- Updated: the date (YYYY-MM-DD)
- This session: what changed
- Next step: the single next thing to do
- Waiting on Vin: anything only Vin can do, or "nothing"

Commit it with the session's work. Skip this only when the session changed nothing.

## Done when

Live at a public URL with ripples, curious koi, drifting petals and optional sound working on desktop and phone, and a README with a demo GIF.

Once this is met, the project is finished: don't add features or polish, only fix real bugs.

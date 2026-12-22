# Reverie — handoff for coding agents

Repo `inathael-58/SillyTavern-Reverie` (public) · SillyTavern extension · version **2.9.7** · default branch `main` · handoff written 2026-12-09.

The README is the user guide (Thai). This file is for whoever changes the code.

## What it does

Formerly **Chat Browser** (renamed at 2.0.0). Phone-first library of every card and chat: gallery of covers with effects, card pages, card editor that stays above the keyboard, chat list with 'chats that continue one story', unread counts, pin/rename/delete, sync.

## Where its data lives

IndexedDB `reverie`. Chat metadata `chat_browser`, reads `main_chat`, `memory_hub`.

## Talks to

`globalThis.Reverie` (old `globalThis.ChatBrowser` kept). Uses `BulkManager` and `CardUpdater` APIs. Listens to `chatautobackup:synced`. Slash `/reverie`, `/chats`.

## Files

- `README.md` (311 lines) — User guide (Thai).
- `core.js` (360 lines) — Reverie — shared state and helpers used by every part (list, gallery, card editor).
- `editor.js` (867 lines) — Reverie — card editor: every field of a character card as a tappable row, and a full-screen text sheet per field that stays above the on-screen keyboard. Made for…
- `float-colors.js` (93 lines) — Shared file (same in every repo). Copy whole; never edit here only.
- `fx.js` (340 lines) — Reverie — effects on covers (the style is picked in Extensions → Reverie). An effect is on while a cover has the class rv_live (style.css draws it). It comes on: - while…
- `gallery.js` (554 lines) — Reverie — gallery: a grid of character and group covers, and a page per card (picture, creator, tags, creator's note and the card's chats).
- `index.js` (3168 lines) — Reverie (formerly Chat Browser) — SillyTavern UI extension Every chat of every character and group in one list: open any of them in one tap, see which chats continue one…
- `lib.js` (765 lines) — Chat Browser — pure helpers (no DOM, no SillyTavern), so they can be tested in Node.
- `manifest.json` (13 lines) — ST extension manifest.
- `night-palette.js` (53 lines) — Shared file (same in every repo). Copy whole; never edit here only.
- `package.json` (6 lines)
- `style.css` (2292 lines) — Chat Browser — colours come from the SillyTavern theme, so it fits any theme.
- `test/avatar.test.mjs` (95 lines) — The card-picture helpers in lib.js: crop frame maths and avatar URLs.
- `test/lib.test.mjs` (305 lines) — tests
- `test/pages.test.mjs` (50 lines) — tests
- `test/refresh.test.mjs` (66 lines) — tests
- `test/version.test.mjs` (13 lines) — tests
- `theme-palette.js` (247 lines) — Shared file (same in every repo). Copy whole; never edit here only.

## Build, test, release

- Tests: `npm test` (runs `node --test test/*.test.mjs`). Run before every commit.
- Release: bump `manifest.json` version **and** `const VERSION` in `core.js` together.

## Watch out

- **`const VERSION` lives in `core.js`, not index.js.** 2.9.2 fixed an endless update toast caused by forgetting it.
- Motion-sensor permission on iOS is asked once per card page, not every open (2.9.1).
- style.css is 2300 lines; change only the rules you need.

## Latest changes (newest first)

- 2026-12-15 Option to toggle card-page hero background blur, plus tiny canvas pre-blur for reliable soft background on WebKit (2.9.7)
- 2026-12-15 Performance pass across gallery, WebKit cover scaling, preview cleaning, targeted DOM updates, CSS FX layers and idle listeners (2.9.6)
- 2026-12-11 Lighter on memory for TauriTavern and iPhone: scaled card-page cover, JPEG cover copies on WebKit, no idle blend or wasted blur layers (2.9.5)
- 2026-11-29 Drop chats that Chat Auto Backup deletes by sync from the list (2.9.4)
- 2026-11-28 Card pages no longer say "no chats yet" while the chat list is still loading (2.9.3)
- 2026-11-21 Fix the endless 'tap to load the new version' toast: core.js VERSION was left at 2.9.0 (2.9.2)
- 2026-11-21 Ask for the motion sensors when a card page opens, once per page, not every time Reverie opens (2.9.1)
- 2026-11-19 Night-friendly night scheme: soft text, faint borders, dark text boxes (2.9.0)
- 2026-11-19 Card lean as a switch for every effect; bloom folded into spotlight (2.8.0)

---

## Rules shared by every inathael-58 SillyTavern extension

These repos were built as one family. The same rules hold in all of them.

### Who uses this and where
- Owner: Kitima (GitHub `inathael-58`), Thai. User-facing text (UI labels, toasts, README) is **Thai**; code comments and commit messages are **English**.
- Runs on **hosted SillyTavern** (a VPS the owner cannot configure: no server plugins, no config changes) and **TauriTavern** (native SillyTavern port) on iPhone and iPad. Phones are the main screen. Every iPhone browser is WebKit, so test assumptions against iOS Safari, not desktop Chrome.
- Installed through SillyTavern → Extensions → Install extension → repo URL. Anything that needs a server plugin is not an option.

### Workflow
- Work on a branch, open a PR, merge into the default branch. Past branches are named `claude/<name>`; use any name you like.
- Commit messages: one English line in the imperative, with the new version in parentheses when it is a release, e.g. `Keep the tray under Quick Dock's z-index (1.6.4)`.
- Change only what the task asks. Do not rewrite or reformat whole files; these files are tuned by hand and a rewrite loses fixes that are not obvious from the code.

### Versions (this has broken several times)
- A release bumps **both** `manifest.json` → `"version"` **and** `const VERSION` in the code (see the repo section for which file). The update toast compares the two; if they differ it loops forever ("tap to load the new version" never goes away).
- After editing `manifest.json`, check it still parses (`node -e "JSON.parse(require('fs').readFileSync('manifest.json'))"`). A commit once left it empty and the extension stopped loading.

### Shared files: copy whole, never edit in one repo only
These files are identical across repos. Never patch them locally. If one must change, bump its version constant and copy the same file to every repo that has it.
- `theme-palette.js` (`PALETTE_VERSION 4`): readable, opaque colors computed from the user's theme.
- `float-colors.js`: adaptive colors for floating buttons.
- `night-palette.js` (`NIGHT_VERSION 1`): dark-room night mode.
- `diagnostics.js`: on-screen Diagnose button (phones have no console).

### Code layout
- Pure logic lives in `lib.js` / `core.js` / `engine.js` with **no DOM and no SillyTavern imports**, so it runs under `node --test`. Keep it that way: put new logic there and test it.
- Run the tests before every commit when the repo has them (`npm test` or `node --test …`, see the repo section).
- Prefer `SillyTavern.getContext()` over importing ST's internal modules (`../../../script.js` etc.); internal imports break when ST updates.
- Each extension exposes itself on `globalThis.<Name>` and some talk to each other (see "Talks to"). Do not rename those globals, events or element ids.

### Phone UI rules (each one cost a release)
- **No `transform` on `position: fixed` elements.** ST puts a 3D perspective on `<html>`; WebKit then draws fixed layers wrongly. Place floating buttons in px from `visualViewport`.
- Size full-screen layers with `100vh` then `100dvh`, never `height: 100%` or `top:0; bottom:0` (can be 0px tall on iPhone).
- Open panels from `click`, not `pointerup`/`touchend` (the same tap otherwise closes it). Let the backdrop ignore clicks for ~450 ms after opening.
- Un-hide the panel first, then render, and catch render errors so they show on screen.
- Settings panel (Extensions tab): long dropdown options and unbroken Thai text widen the whole column on iPhone. Constrain width (`min-width: 0`, `max-width: 100%`, `overflow-wrap: anywhere`) and test at 375 px.
- Respect Reduced Motion, but keep busy spinners turning (slower).

### Look: one visual system
- Information panels are **opaque**; floating buttons may stay translucent.
- Contrast floor on panels: text 4.5:1; icons, accent borders, state colors 3:1. Take colors from the palette variables, never literal hex.
- One accent per extension. One grey family. At most four border radii, defined once as tokens on `:root`.
- Icons are Font Awesome classes (ST already loads them), not emoji. No decorative gradients, glow, sparkles or confetti on extension chrome.
- Old code breaks some of these; apply them to what you touch, don't mass-rewrite.

Full guides are in the `skills/` folder of the handoff pack: `sillytavern-extension-overlays`, `sillytavern-extension-settings-ui`, `sillytavern-theme-colors`. Read the matching one before UI work.

### Thai text
- When writing Thai text that a chat model will read (prompts, greetings), put no space before or after names or `{{user}}`; models copy the spacing.
- Thai has no word spaces. Word splitting uses `Intl.Segmenter('th')`. Keep this in mind for search, keyword matching and line wrapping.

## Efficient Execution & Token Budget
- **Targeted Reads:** Read only files directly relevant to the task. Avoid broad codebase scans when target files are known.
- **No Redundant Reads:** Do not reread an already-inspected file unless it was modified, new evidence requires it, or prior details were lost after context compaction.
- **No Loop Verification:** Reuse findings from previous reads and tool outputs. Do not repeatedly summarize, re-plan, or re-verify established facts.
- **Strict Subagent & Browser Policy:** Never spawn subagents, browser agents, or Playwright unless explicitly requested or strictly required for the task.
- **Scoped Testing:** Run only tests directly related to the changed files or functions (e.g., skip full test suites for CSS/UI tweaks).
- **Stop When Done:** Make focused edits, verify once, then stop immediately and report. If blocked, state the exact blocker instead of repeating the same checks.

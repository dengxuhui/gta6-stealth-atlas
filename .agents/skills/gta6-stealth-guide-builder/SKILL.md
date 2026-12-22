---
name: gta6-stealth-guide-builder
description: >-
  End-to-end workflow to discover, download, visually inspect, and reconstruct
  1:1 GTA 6 stealth walkthrough guides (gang hideouts, payday loan shops,
  jewelry stores, small/major banks) from Bilibili and YouTube into
  Leonida Stealth Atlas (`src/data/locations.ts`), verify builds, and deploy to
  Cloudflare Pages. Activate whenever adding new GTA 6 locations, updating
  routes, or batch-building stealth guides in this repo.
---

# GTA 6 Stealth Guide Builder

Use this repeatable 5-stage pipeline whenever adding or refining locations in `gta6-stealth-atlas`. Never invent placeholder video IDs or guess floorplans from text alone — always reconstruct from real gameplay videos and in-game minimap captures.

## Stage 1: Discover Candidate Walkthrough Videos

Run the bundled discovery script (automatically loads `.env` or falls back to `../gta6-sentiment-research/.env` for `BILIBILI_COOKIE` and `YOUTUBE_API_KEY`):

```bash
uv run --with httpx python scripts/video_pipeline.py search \
  --location <slug> \
  --bili "GTA6 <中文据点名> 潜行" "给他爱6 <中文据点名>" \
  --yt "GTA 6 <English Name> 100% stealth" "GTA 6 <English Name> illegal operation"
```

Selection criteria:
- Prefer **YouTube** 100% Stealth / Non-Lethal / No Damage runs (150K+ views or chapters in description; reliable channels include *Perfect Score*, *LunarGaming*, *Ardee Artoo*, *Dopamine Hunter*, *Kibbles Gaming*).
- Note: Bilibili currently suppresses `GTA6` gameplay search results; still keep `--bili` enabled in case Chinese mirrors appear, and fall back to YouTube automatically.
- Pick **2 distinct approaches** per location when available (e.g. `cheese_creative` / `silenced_precision` vs `duo_sync` / `melee_ghost`).

## Stage 2: Download Video & Extract Storyboard + Dense Minimap Grid

Download a compact 480p copy and extract frames + minimap crops (always uses `uvx yt-dlp --remote-components ejs:github --cookies-from-browser chrome` to bypass YouTube JS challenges):

```bash
uv run --with httpx python scripts/video_pipeline.py inspect \
  --location <slug> \
  --platform youtube \
  --id <VIDEO_ID> \
  --interval 12
```

Then generate a high-density bottom-left in-game minimap contact sheet (every 5–6s) so you can trace every wall, doorway, room divider, water edge, and stairwell 1:1:

```bash
ffmpeg -y -i cache/<slug>/youtube_<VIDEO_ID>/video.mp4 \
  -vf "fps=1/5,crop=195:118:18:352,scale=260:-1,tile=6x14" \
  -frames:v 1 -q:v 3 \
  cache/<slug>/youtube_<VIDEO_ID>/dense_minimap_grid.jpg
```

## Stage 3: Visual Analysis Checklist

Open `storyboard.jpg` and `dense_minimap_grid.jpg` directly via `read_file` and verify all 6 items before writing data:

1. **True Architectural Geometry**: Trace exact building shape (e.g. narrow single-corridor bar vs L-shaped 2F warehouse vs flat rooftop overlooking rear service yard), room partitions, doorways, stairwells, water channels, and exterior cover.
2. **Exact Safe Code & Key Valuables**: Confirm exact 4-digit safe code, unique weapons, vehicles, and Stealth Bonus triggers from video frames/descriptions.
3. **Real Entry & Extraction Points**: Verify actual stealth entry (fence gap, roof climb, back double doors, side corridor) and cleanest exit (swim channel, beach dunes, getaway vehicle).
4. **Enemy Positions, Patrols & Radio Carriers**: Place `enemies` accurately on the reconstructed floor coordinates (`1100 x 700` viewBox), marking facing angle (`facingDeg`: 0=East, 90=South, 180=West, 270=North), `fovRadius`, `patrolPath`, `hasRadio`, and `role` (`guard` | `patrol` | `lookout` | `lieutenant`).
5. **Step-by-Step Path & Verified Timestamps**: Align every `RouteStep.path` polyline cleanly through real doorways without clipping walls, and bind exact `videoTimeSec` matching the storyboard frame timestamp.
6. **Multi-Route Attribution**: Populate `sourceVideo` with real `platform`, `videoId`, `author`, `title`, and `url`.

## Stage 4: Author Data in `src/data/locations.ts`

- Follow the `TacticalLocation` interface in `src/types/tactical.ts`.
- Keep each floor's coordinate space `width: 1100, height: 700`.
- Use GTA 6 radar zone kinds (`indoor`, `restricted`, `outdoor`, `road`, `water`, `grass`) and authentic POI types (`entry`, `entry_lockpick`, `safe`, `camera`, `security_panel`, `loot_weapon`, `loot_valuable`, `body_hide`, `stairs`, `vehicle_extract`).
- Write guide data in Chinese, then add the English for every new or changed string to `src/i18n/content/en.json` (key = the exact Chinese text on screen). Run `pnpm i18n:check` to list what is missing. English conventions:
  - Keep every number, code, direction and `#n` from the Chinese.
  - Step titles are short imperative phrases with no final period. Tips are full sentences; the UI splits them after `.`, `!` or `?`, so avoid abbreviations such as "vs." or "No. 1" mid-sentence.
  - Rewards read `Main item (note)`, with parentheses only around the note.
  - Map labels (POIs, zones, enemies) stay within about 25 characters.
- Never commit anything under `cache/` or `.env` (already gitignored).

## Stage 5: Verify, Deploy & Push

```bash
pnpm i18n:check && pnpm build
npx --yes wrangler@4.176.0 pages deploy dist --project-name gta6-stealth-atlas --branch main --commit-dirty=true
git add -A && git commit -m "feat: add 1:1 stealth guide for <Location Name>" && git push origin main
```

- Production URL: `https://gta6-stealth-atlas.pages.dev/`
- Never pass `--force` on subsequent Cloudflare Pages deployments (project already exists).

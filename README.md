# BigID Events Portal v2

Multi-show interactive checklist for the BigID events team.

## What's in here

| File | What it does |
|------|-------------|
| `index.html` | The whole app — self-contained, no build step |
| `appsscript-backend.gs` | Google Apps Script that receives progress and writes to Sheets |
| `README.md` | This file |

## Features

- **Dashboard** — all shows at a glance with progress bars and phase status
- **Add a show** — form-based, no code editing required
- **Edit a show** — update details, add/change resource links, or delete
- **Per-show independent checklists** — each show tracks its own state
- **Light gating** — phases unlock once you've touched the previous one
- **Save to Drive** — sends a snapshot of all shows to Google Sheets
- **Confetti** — because milestones deserve it

## Deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_ORG/events-playbook.git
git push -u origin main
```

Settings → Pages → Deploy from branch: `main`, folder: `/root`

## Wire up Google Sheets

1. Go to [script.google.com](https://script.google.com) → New project
2. Paste the contents of `appsscript-backend.gs`
3. Deploy → New deployment → Web app
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Copy the deployment URL
5. In the playbook, click **Save to Drive** → paste the URL

The sheet is created automatically on first save. Each save call logs one row per show.

## Adding a show (no code needed)

Click **+ Add a show** on the dashboard. Fill in:
- Show name, dates, location
- Audience and format
- Tags (shown as pills on the card)
- Resource links (name + URL pairs)

That's it. The full 4-phase checklist applies to every show automatically.

## Checklist phases

1. **Contract Signed** — ads, social, meeting campaigns, exec calendars, kickoff
2. **Pre-Show Prep** — video kit, collateral, staffing, stickers (mandatory), logistics
3. **At the Show** — daily standup, lead capture, social coverage, intel
4. **Post-Event** — email sequences, sales handoff, retro, results report

Resources tab pulls from the links you added when creating the show.

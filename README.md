# Matchday — World Cup 2026 Draft Pool

Live scoreboard for a 9-person World Cup 2026 fantasy draft. Nine friends each
draft five countries; points accrue by how far each country advances. A Node
server pulls live standings/fixtures from the API-Sports football API and serves
the tracker frontend.

## Run locally

```bash
APISPORTS_KEY=your_key_here node server.js
# open http://localhost:3000
```

(No `npm install` needed — the server uses only Node built-ins.)

## Deploy to Render

1. Push this folder to a GitHub repo.
2. In Render: **New → Web Service**, connect the repo.
   - Runtime: **Node**
   - Build command: *(leave empty)*
   - Start command: `node server.js`
3. Add an environment variable **`APISPORTS_KEY`** = your API-Sports key.
4. Deploy. Render gives you a public `https://<name>.onrender.com` URL to share.

> Free tier sleeps after ~15 min idle (≈30–50s cold start on the next visit).
> Upgrade to the Starter plan to keep it always warm.

## Scoring

Cumulative: group 1st/2nd/3rd-qualified = 3/2/1; then reaching R16 +4, QF +5,
SF +6, Final +7, Champion +8. Group winner + champion = 33.
**Void rule:** if any undrafted team finishes better than one of your teams,
that pick's points don't count.

## Endpoints

- `/` — the tracker UI
- `/api/results` — live results in the frontend's data shape (drives the UI)
- `/api/scores` — server-side computed leaderboard (JSON)

Config: `draft.js` (the 9 drafts + scoring), `public/data/wc26.js` (frontend
scoring engine), `server.js` (API integration).

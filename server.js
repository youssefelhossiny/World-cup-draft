// Live scoreboard backend for the World Cup 2026 draft pool.
// Fetches standings + fixtures from API-Sports, computes each team's points
// per the pool rules, and serves a leaderboard JSON + the static frontend.

const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const { DRAFT, ALIASES, SCORING } = require("./draft");

const API_KEY = process.env.APISPORTS_KEY || "cbac508659d34675890ee1072ccc4435";
const LEAGUE = 1;
const SEASON = 2026;
const PORT = process.env.PORT || 3000;

// --- API helper ------------------------------------------------------------
function apiGet(endpoint) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        host: "v3.football.api-sports.io",
        path: endpoint,
        headers: { "x-apisports-key": API_KEY },
      },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => {
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(e);
          }
        });
      }
    );
    req.on("error", reject);
    req.setTimeout(30000, () => req.destroy(new Error("API timeout")));
    req.end();
  });
}

// --- name normalisation ----------------------------------------------------
function canon(name) {
  if (!name) return "";
  const key = name.trim().toLowerCase();
  if (ALIASES[key]) return ALIASES[key];
  return name.trim();
}

// --- round name mapping ----------------------------------------------------
// API round strings vary; map them to our four knockout tiers (in order).
const ROUND_ORDER = ["Round of 16", "Quarter-finals", "Semi-finals", "Final"];
function mapRound(roundStr) {
  const r = (roundStr || "").toLowerCase();
  if (r.includes("round of 16") || r.includes("1/8")) return "Round of 16";
  if (r.includes("quarter") || r.includes("1/4")) return "Quarter-finals";
  if (r.includes("semi") || r.includes("1/2")) return "Semi-finals";
  if (r.includes("3rd place") || r.includes("third place")) return null; // ignore
  if (r.includes("final")) return "Final";
  return null;
}

// --- core scoring ----------------------------------------------------------
async function computeScores() {
  const [standingsRes, fixturesRes] = await Promise.all([
    apiGet(`/standings?league=${LEAGUE}&season=${SEASON}`),
    apiGet(`/fixtures?league=${LEAGUE}&season=${SEASON}`),
  ]);

  // teamStats[canonName] = { points, breakdown:{...}, group, rank, status }
  const teamStats = {};
  function ensure(name) {
    const c = canon(name);
    if (!teamStats[c])
      teamStats[c] = {
        name: c,
        points: 0,
        group: null,
        groupRank: null,
        reached: null, // furthest knockout round reached
        eliminated: false,
        champion: false,
        breakdown: [],
      };
    return teamStats[c];
  }

  // 1) Group standings -> group rank points (top 3 only) + record group/rank.
  const standings =
    standingsRes.response && standingsRes.response[0]
      ? standingsRes.response[0].league.standings
      : [];
  for (const group of standings) {
    const groupName = group[0] ? group[0].group : "";
    // Skip the phantom "Group Stage" aggregate bucket (best thirds ranking).
    if (!/^Group [A-L]$/.test(groupName || "")) continue;
    for (const row of group) {
      const t = ensure(row.team.name);
      t.group = groupName;
      t.groupRank = row.rank;
      t.played = row.all.played;
      const pts = SCORING.groupRank[row.rank];
      if (pts) {
        t.points += pts;
        t.breakdown.push({ label: `${ordinal(row.rank)} in ${groupName}`, pts });
      }
    }
  }

  // 2) Knockout fixtures -> reached-round points + champion.
  const fixtures = fixturesRes.response || [];
  // Group knockout fixtures by mapped round, in tournament order.
  const knockoutByRound = {};
  for (const f of fixtures) {
    const tier = mapRound(f.league.round);
    if (!tier) continue;
    (knockoutByRound[tier] = knockoutByRound[tier] || []).push(f);
  }

  for (const tier of ROUND_ORDER) {
    const fs2 = knockoutByRound[tier] || [];
    for (const f of fs2) {
      const home = ensure(f.teams.home.name);
      const away = ensure(f.teams.away.name);
      // Any team appearing in a knockout fixture has *reached* that round.
      for (const t of [home, away]) {
        if (!t.reached || roundRank(tier) > roundRank(t.reached)) {
          t.reached = tier;
        }
      }
      // Determine winner/loser if finished, to mark elimination + champion.
      const finished = f.fixture.status.short === "FT" ||
        f.fixture.status.short === "AET" ||
        f.fixture.status.short === "PEN";
      if (finished) {
        const winnerHome = f.teams.home.winner;
        const winnerAway = f.teams.away.winner;
        if (winnerHome === true) { away.eliminated = true; if (tier === "Final") home.champion = true; }
        else if (winnerAway === true) { home.eliminated = true; if (tier === "Final") away.champion = true; }
      }
    }
  }

  // Award cumulative reached-round points + champion bonus.
  for (const t of Object.values(teamStats)) {
    if (t.reached) {
      for (const tier of ROUND_ORDER) {
        if (roundRank(tier) <= roundRank(t.reached)) {
          const pts = SCORING.roundReached[tier];
          t.points += pts;
          t.breakdown.push({ label: `Reached ${tier}`, pts });
        }
      }
    }
    if (t.champion) {
      t.points += SCORING.champion;
      t.breakdown.push({ label: "World Cup Champion", pts: SCORING.champion });
    }
  }

  // 3) Build per-player leaderboard.
  const players = Object.entries(DRAFT).map(([player, picks]) => {
    const teams = picks.map((p) => {
      const c = canon(p);
      const st = teamStats[c] || { name: c, points: 0, breakdown: [], group: null, groupRank: null };
      return { ...st, draftName: p };
    });
    const total = teams.reduce((s, t) => s + t.points, 0);
    return { player, teams, total };
  });
  players.sort((a, b) => b.total - a.total);

  // Stage detection for the header.
  const hasKO = Object.keys(knockoutByRound).length > 0;
  return {
    updatedAt: new Date().toISOString(),
    stage: hasKO ? "Knockout stage" : "Group stage",
    players,
  };
}

function roundRank(tier) { return ROUND_ORDER.indexOf(tier); }
function ordinal(n) { return ["", "1st", "2nd", "3rd", "4th"][n] || n + "th"; }

// --- results in the frontend RESULTS shape ---------------------------------
// Maps the live API standings + fixtures into { TeamName: {group, groupRank,
// reached, undrafted} } — exactly what the browser's WC26 scoring engine
// (public/data/wc26.js) consumes, so the void rule / breakdowns / bracket all
// run client-side on real data. The server's own /api/scores is unaffected.

// Map our server round tiers -> the frontend stage codes.
const TIER_TO_STAGE = {
  "Round of 16": "R16",
  "Quarter-finals": "QF",
  "Semi-finals": "SF",
  "Final": "Final",
};

async function computeResults() {
  const [standingsRes, fixturesRes] = await Promise.all([
    apiGet(`/standings?league=${LEAGUE}&season=${SEASON}`),
    apiGet(`/fixtures?league=${LEAGUE}&season=${SEASON}`),
  ]);

  const drafted = new Set(Object.values(DRAFT).flat().map(canon));
  const out = {}; // canonName -> { group, groupRank, reached, undrafted? }

  // 1) Group standings -> group letter + rank.
  const standings =
    standingsRes.response && standingsRes.response[0]
      ? standingsRes.response[0].league.standings
      : [];
  for (const group of standings) {
    const groupName = group[0] ? group[0].group : "";
    const m = /^Group ([A-L])$/.exec(groupName || "");
    if (!m) continue; // skip the aggregate "Group Stage" bucket (handled below)
    for (const row of group) {
      const name = canon(row.team.name);
      out[name] = {
        group: m[1],
        groupRank: row.rank,
        reached: null,
        ...(drafted.has(name) ? {} : { undrafted: true }),
      };
    }
  }

  // 1b) Best-thirds qualification. WC2026 advances 8 of the 12 third-placed
  //     teams to the Round of 32. The API's aggregate "Group Stage" bucket
  //     ranks those 12; the qualifying ones carry description "Round of 32".
  //     Mark them reached:"R32" so the 3rd-place qualifier point (1 pt) counts
  //     even before any knockout fixture is played.
  const thirdsBucket = standings.find(
    (g) => g[0] && !/^Group [A-L]$/.test(g[0].group || "")
  );
  if (thirdsBucket) {
    for (const row of thirdsBucket) {
      const name = canon(row.team.name);
      const qualifies = /round of 32|round of 16|qualif/i.test(row.description || "");
      // Only third-placed teams gain qualification this way; 1st/2nd already through.
      if (qualifies && out[name] && out[name].groupRank === 3 && !out[name].reached) {
        out[name].reached = "R32";
      }
    }
  }

  // 2) Knockout fixtures -> furthest stage reached + champion.
  const fixtures = fixturesRes.response || [];
  const knockoutByRound = {};
  for (const f of fixtures) {
    const tier = mapRound(f.league.round);
    if (!tier) continue;
    (knockoutByRound[tier] = knockoutByRound[tier] || []).push(f);
  }
  const stageRank = (s) => ["GROUP", "R32", "R16", "QF", "SF", "Final", "Champion"].indexOf(s || "GROUP");
  function setReached(name, stage) {
    const c = canon(name);
    if (!out[c]) out[c] = { group: null, groupRank: null, reached: null, ...(drafted.has(c) ? {} : { undrafted: true }) };
    if (stageRank(stage) > stageRank(out[c].reached)) out[c].reached = stage;
  }
  for (const tier of ROUND_ORDER) {
    const stage = TIER_TO_STAGE[tier];
    for (const f of knockoutByRound[tier] || []) {
      setReached(f.teams.home.name, stage);
      setReached(f.teams.away.name, stage);
      const finished = ["FT", "AET", "PEN"].includes(f.fixture.status.short);
      if (finished && tier === "Final") {
        if (f.teams.home.winner === true) setReached(f.teams.home.name, "Champion");
        else if (f.teams.away.winner === true) setReached(f.teams.away.name, "Champion");
      }
    }
  }

  return out;
}

// --- server ----------------------------------------------------------------
let cache = { data: null, at: 0 };
let resultsCache = { data: null, at: 0 };
const CACHE_MS = 60 * 1000; // refresh at most once a minute

const server = http.createServer(async (req, res) => {
  if (req.url === "/api/scores") {
    try {
      if (!cache.data || Date.now() - cache.at > CACHE_MS) {
        cache = { data: await computeScores(), at: Date.now() };
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(cache.data));
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: String(e) }));
    }
    return;
  }
  // RESULTS-shaped feed the browser scoring engine consumes (WC26.fetchResults).
  if (req.url === "/api/results") {
    try {
      if (!resultsCache.data || Date.now() - resultsCache.at > CACHE_MS) {
        resultsCache = { data: await computeResults(), at: Date.now() };
      }
      res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify(resultsCache.data));
    } catch (e) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: String(e) }));
    }
    return;
  }
  // static files — the tracker app lives under ui_kits/draft-tracker/
  let file = req.url === "/" ? "/ui_kits/draft-tracker/index.html" : req.url;
  const fp = path.join(__dirname, "public", file);
  if (!fp.startsWith(path.join(__dirname, "public"))) {
    res.writeHead(403); res.end(); return;
  }
  fs.readFile(fp, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    const ext = path.extname(fp);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript" };
    res.writeHead(200, { "Content-Type": types[ext] || "text/plain" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`World Cup pool scoreboard → http://localhost:${PORT}`);
});

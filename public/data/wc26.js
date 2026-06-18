/* ============================================================================
   WC26 — Matchday Draft Tracker : SINGLE EDITABLE DATA + SCORING ENGINE
   ----------------------------------------------------------------------------
   This is the one place to edit results. Plug in the API-Sports football API
   (v3.football.api-sports.io, league=1, season=2026) by replacing the body of
   fetchResults() so it returns the same `teams` shape, or just hand-edit the
   RESULTS object below. Everything in the UI derives from computeLeaderboard().

   Exposes window.WC26 = { DRAFT, SCORING, TEAMS, computeLeaderboard, ... }.
   ========================================================================== */
(function () {
  "use strict";

  // --- The 9 drafts (canonical team names) --------------------------------
  const DRAFT = {
    Maher:    ["Spain", "Ecuador", "Sweden", "Australia", "Qatar"],
    Youssef:  ["France", "Uruguay", "Türkiye", "Ghana", "New Zealand"],
    Muhammad: ["Portugal", "Morocco", "Senegal", "Saudi Arabia", "Jordan"],
    Arun:     ["Argentina", "USA", "Mexico", "Bosnia & Herzegovina", "Uzbekistan"],
    Sam:      ["Brazil", "Croatia", "Norway", "Scotland", "Tunisia"],
    Ibrahim:  ["England", "Colombia", "Ivory Coast", "Paraguay", "South Africa"],
    Jadon:    ["Belgium", "Switzerland", "Austria", "Egypt", "Cape Verde Islands"],
    Jack:     ["Germany", "Netherlands", "South Korea", "Iran", "Congo DR"],
    Ben:      ["Japan", "Canada", "Czechia", "Algeria", "Panama"],
  };

  // --- Scoring (cumulative). Matches the pool rules. ----------------------
  const SCORING = {
    groupRank: { 1: 3, 2: 2, 3: 1 },              // 3rd only scores if it qualified
    roundReached: { "R16": 4, "QF": 5, "SF": 6, "Final": 7 },
    champion: 8,
  };

  // Stage order, low -> high. "R32" is played but awards no points.
  const STAGE_ORDER = ["GROUP", "R32", "R16", "QF", "SF", "Final", "Champion"];
  const STAGE_LABEL = {
    GROUP: "Group stage", R32: "Round of 32", R16: "Round of 16",
    QF: "Quarter-final", SF: "Semi-final", Final: "Final", Champion: "Champion",
  };

  // --- ISO codes for flags (flagcdn.com) ----------------------------------
  const ISO = {
    "Spain":"es","Ecuador":"ec","Sweden":"se","Australia":"au","Qatar":"qa",
    "France":"fr","Uruguay":"uy","Türkiye":"tr","Ghana":"gh","New Zealand":"nz",
    "Portugal":"pt","Morocco":"ma","Senegal":"sn","Saudi Arabia":"sa","Jordan":"jo",
    "Argentina":"ar","USA":"us","Mexico":"mx","Bosnia & Herzegovina":"ba","Uzbekistan":"uz",
    "Brazil":"br","Croatia":"hr","Norway":"no","Scotland":"gb-sct","Tunisia":"tn",
    "England":"gb-eng","Colombia":"co","Ivory Coast":"ci","Paraguay":"py","South Africa":"za",
    "Belgium":"be","Switzerland":"ch","Austria":"at","Egypt":"eg","Cape Verde Islands":"cv",
    "Germany":"de","Netherlands":"nl","South Korea":"kr","Iran":"ir","Congo DR":"cd",
    "Japan":"jp","Canada":"ca","Czechia":"cz","Algeria":"dz","Panama":"pa",
    "Denmark":"dk","Poland":"pl","Nigeria":"ng",
  };

  // --- RESULTS (placeholder snapshot). reached = furthest stage reached. ---
  //  group / groupRank from standings; reached null === out in group stage.
  //  Three UNDRAFTED teams (Denmark, Poland, Nigeria) drive the void rule.
  const RESULTS = {
    // --- knockout runners (all drafted) ---
    "Spain":      { group:"A", groupRank:1, reached:"Champion" },
    "Argentina":  { group:"B", groupRank:1, reached:"Final" },
    "Brazil":     { group:"D", groupRank:1, reached:"SF" },
    "France":     { group:"C", groupRank:1, reached:"SF" },
    "Portugal":   { group:"E", groupRank:1, reached:"QF" },
    "England":    { group:"F", groupRank:1, reached:"QF" },
    "Germany":    { group:"G", groupRank:1, reached:"QF" },
    "Netherlands":{ group:"H", groupRank:1, reached:"QF" },
    "Croatia":    { group:"D", groupRank:2, reached:"R16" },
    "Morocco":    { group:"B", groupRank:2, reached:"R16" },
    "USA":        { group:"A", groupRank:2, reached:"R16" },
    "Belgium":    { group:"F", groupRank:2, reached:"R16" },
    "Japan":      { group:"H", groupRank:2, reached:"R16" },
    "Uruguay":    { group:"E", groupRank:2, reached:"R16" },
    "Colombia":   { group:"G", groupRank:2, reached:"R16" },
    "Switzerland":{ group:"C", groupRank:2, reached:"R16" },
    // --- group winners / 2nds who fell in R32 (group pts only) ---
    "Mexico":     { group:"I", groupRank:1, reached:"R32" },
    "Senegal":    { group:"J", groupRank:1, reached:"R32" },
    "Ivory Coast":{ group:"K", groupRank:1, reached:"R32" },
    "Austria":    { group:"L", groupRank:1, reached:"R32" },
    "Türkiye":    { group:"J", groupRank:2, reached:"R32" },
    "Canada":     { group:"L", groupRank:2, reached:"R32" },
    // --- 3rd-place qualifiers (1 pt) who fell in R32 — VOID targets ---
    "Tunisia":      { group:"A", groupRank:3, reached:"R32" },
    "Saudi Arabia": { group:"B", groupRank:3, reached:"R32" },
    "Scotland":     { group:"C", groupRank:3, reached:"R32" },
    "Ghana":        { group:"E", groupRank:3, reached:"R32" },
    "South Africa": { group:"H", groupRank:3, reached:"R32" },
    "South Korea":  { group:"I", groupRank:3, reached:"R32" },
    "Norway":       { group:"J", groupRank:3, reached:"R32" },
    "Czechia":      { group:"K", groupRank:3, reached:"R32" },
    // --- group-stage exits (0 pts) ---
    "Qatar":               { group:"A", groupRank:4, reached:null },
    "Jordan":              { group:"B", groupRank:4, reached:null },
    "Panama":              { group:"C", groupRank:4, reached:null },
    "Cape Verde Islands":  { group:"D", groupRank:3, reached:null },
    "Uzbekistan":          { group:"D", groupRank:4, reached:null },
    "New Zealand":         { group:"E", groupRank:4, reached:null },
    "Iran":                { group:"F", groupRank:3, reached:null },
    "Congo DR":            { group:"F", groupRank:4, reached:null },
    "Egypt":               { group:"G", groupRank:3, reached:null },
    "Algeria":             { group:"G", groupRank:4, reached:null },
    "Bosnia & Herzegovina":{ group:"H", groupRank:4, reached:null },
    "Australia":           { group:"I", groupRank:4, reached:null },
    "Ecuador":             { group:"J", groupRank:4, reached:null },
    "Sweden":              { group:"K", groupRank:4, reached:null },
    "Paraguay":            { group:"L", groupRank:3, reached:null },
    // --- UNDRAFTED teams (drive the void rule) ---
    "Denmark":             { group:"I", groupRank:2, reached:"R32", undrafted:true },
    "Poland":              { group:"K", groupRank:2, reached:"R32", undrafted:true },
    "Nigeria":             { group:"L", groupRank:4, reached:null,  undrafted:true },
  };

  // ---- helpers -----------------------------------------------------------
  const stageIdx = (s) => STAGE_ORDER.indexOf(s || "GROUP");
  function flagUrl(name, w) {
    const code = ISO[name];
    return code ? `https://flagcdn.com/w${w || 80}/${code}.png` : null;
  }

  // advancement score for the void comparison (higher = finished better)
  function advScore(r) {
    const reachedRank = r.reached ? stageIdx(r.reached) : 0; // GROUP=0..Champion=6
    // group-stage exits ranked below any team that reached R32+
    const base = r.reached ? reachedRank * 10 : -10;
    return base + (5 - (r.groupRank || 4)); // better group rank breaks ties
  }

  // ---- per-team scoring --------------------------------------------------
  function scoreTeam(name) {
    const r = RESULTS[name] || { group: null, groupRank: null, reached: null };
    const breakdown = [];
    let pts = 0;

    // group rank points (3rd only if it qualified === reached R32+)
    const qualified = !!r.reached;
    let gp = 0;
    if (r.groupRank === 1) gp = SCORING.groupRank[1];
    else if (r.groupRank === 2) gp = SCORING.groupRank[2];
    else if (r.groupRank === 3 && qualified) gp = SCORING.groupRank[3];
    if (gp) { pts += gp; breakdown.push({ label: `${ordinal(r.groupRank)} in Group ${r.group}`, pts: gp, stage: "GROUP" }); }

    // cumulative knockout points (R32 awards none)
    const ri = stageIdx(r.reached);
    [["R16", "Reached Round of 16"], ["QF", "Reached Quarter-final"],
     ["SF", "Reached Semi-final"], ["Final", "Reached Final"]].forEach(([st, lbl]) => {
      if (ri >= stageIdx(st)) { pts += SCORING.roundReached[st]; breakdown.push({ label: lbl, pts: SCORING.roundReached[st], stage: st }); }
    });
    if (r.reached === "Champion") { pts += SCORING.champion; breakdown.push({ label: "Won the World Cup", pts: SCORING.champion, stage: "Champion" }); }

    return { name, iso: ISO[name] || null, flag: flagUrl(name), ...r, qualified, rawPoints: pts, breakdown };
  }

  // ---- leaderboard -------------------------------------------------------
  function computeLeaderboard(results, opts) {
    const applyVoid = !opts || opts.applyVoid !== false; // default: void rule ON
    const src = results || RESULTS;
    // best advancement among undrafted teams = the void threshold
    const drafted = new Set(Object.values(DRAFT).flat());
    let bestUndrafted = -Infinity, bestUndraftedTeam = null;
    Object.keys(src).forEach((name) => {
      if (src[name].undrafted || !drafted.has(name)) {
        const s = advScore(src[name]);
        if (s > bestUndrafted) { bestUndrafted = s; bestUndraftedTeam = name; }
      }
    });

    const players = Object.entries(DRAFT).map(([player, picks]) => {
      const teams = picks.map((name) => {
        const t = scoreTeam(name);
        const voided = advScore(src[name] || {}) < bestUndrafted;
        const counted = voided && applyVoid;
        return { ...t, voided: counted, wouldVoid: voided, effectivePoints: counted ? 0 : t.rawPoints };
      });
      const total = teams.reduce((s, t) => s + t.effectivePoints, 0);
      return { player, teams, total };
    });

    players.sort((a, b) => b.total - a.total || b.teams.filter(t => !t.voided).length - a.teams.filter(t => !t.voided).length);
    // dense rank (ties share a rank)
    let rank = 0, prev = null;
    players.forEach((p, i) => { if (p.total !== prev) { rank = i + 1; prev = p.total; } p.rank = rank; });

    return {
      updatedAt: new Date().toISOString(),
      stage: "Knockout stage",
      voidThresholdTeam: bestUndraftedTeam,
      players,
    };
  }

  // ---- bracket view: drafted teams alive at each stage -------------------
  function bracket() {
    const drafted = Object.values(DRAFT).flat();
    const owner = {};
    Object.entries(DRAFT).forEach(([p, picks]) => picks.forEach((t) => (owner[t] = p)));
    const tiers = ["Champion", "Final", "SF", "QF", "R16", "R32", "GROUP"];
    const byTier = {};
    tiers.forEach((t) => (byTier[t] = []));
    drafted.forEach((name) => {
      const t = scoreTeam(name);
      const tier = t.reached || "GROUP";
      byTier[tier].push({ ...t, owner: owner[name] });
    });
    return byTier;
  }

  function ordinal(n) { return ({1:"1st",2:"2nd",3:"3rd",4:"4th"})[n] || (n + "th"); }

  // ---- API hook (live data) ----------------------------------------------
  // Fetches the server's /api/results feed (built from the API-Sports football
  // API, league 1 / season 2026) which returns the same RESULTS shape. Falls
  // back to the static snapshot if the server is unreachable.
  async function fetchResults() {
    try {
      const res = await fetch("/api/results", { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      if (data && data.error) throw new Error(data.error);
      if (!data || !Object.keys(data).length) throw new Error("empty results");
      return data;
    } catch (e) {
      console.warn("[WC26] live fetch failed, using static snapshot:", e.message);
      return null; // null => caller keeps the static snapshot
    }
  }

  // Replace the live RESULTS in place so every engine function (scoreTeam,
  // bracket, computeLeaderboard's default source) sees the new data.
  function applyResults(next) {
    if (!next) return false;
    Object.keys(RESULTS).forEach((k) => delete RESULTS[k]);
    Object.assign(RESULTS, next);
    return true;
  }

  window.WC26 = {
    DRAFT, SCORING, RESULTS, ISO, STAGE_ORDER, STAGE_LABEL,
    flagUrl, scoreTeam, computeLeaderboard, bracket, fetchResults, applyResults, advScore, ordinal,
  };
})();

/* Matchday Draft Tracker — app shell: header, tabs, summary strip, orchestration. */
(function () {
  const React = window.React;
  const { useState, useEffect, useMemo } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const { Button, Badge, StatTile } = DS;
  const W = window.WC26;

  const TABS = [
    { key: "leaderboard", label: "Leaderboard", icon: "trophy" },
    { key: "bracket", label: "Bracket", icon: "git-fork" },
    { key: "rules", label: "Rules", icon: "scroll-text" },
  ];

  function Header({ updatedAt, source, onRefresh }) {
    const live = source === "live";
    const sourceBadge = source === "loading"
      ? <Badge tone="neutral" dot size="sm">Loading</Badge>
      : live
        ? <Badge tone="flare" variant="solid" dot size="sm">Live</Badge>
        : <Badge tone="gold" dot size="sm">Demo</Badge>;
    return (
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap", paddingBottom: 18, borderBottom: "1px solid var(--border-subtle)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 44, height: 44, borderRadius: "var(--r-md)", background: "var(--grad-pitch)", boxShadow: "0 6px 18px -6px var(--pitch-glow)" }}>
            <i data-lucide="trophy" style={{ width: 24, height: 24, color: "var(--text-on-accent)" }}></i>
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "var(--fs-h4)", letterSpacing: "-0.01em", textTransform: "uppercase", color: "var(--text-primary)", lineHeight: 1.05, maxWidth: 320 }}>Better dashboard than dumb and dumber</span>
              {sourceBadge}
            </div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-tertiary)", marginTop: 3 }}>World Cup 2026 · Draft Pool</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-tertiary)" }}>Updated {updatedAt}</span>
          <Button variant="secondary" size="sm" disabled={source === "loading"} onClick={onRefresh} iconLeft={<i data-lucide="refresh-cw" style={{ width: 14, height: 14 }}></i>}>Refresh</Button>
        </div>
      </header>
    );
  }

  function App() {
    const [tab, setTab] = useState("leaderboard");
    const [voidOn, setVoidOn] = useState(true);
    const [source, setSource] = useState("loading"); // "live" | "demo" | "loading"
    const [loadedAt, setLoadedAt] = useState(() => new Date());
    const [tick, setTick] = useState(0); // bump to recompute after live data lands

    const load = React.useCallback(async () => {
      setSource("loading");
      const next = await W.fetchResults();
      const ok = W.applyResults(next);
      setSource(ok ? "live" : "demo");
      setLoadedAt(new Date());
      setTick((t) => t + 1);
    }, []);

    useEffect(() => { load(); }, [load]);

    const data = useMemo(() => W.computeLeaderboard(W.RESULTS, { applyVoid: voidOn }), [voidOn, tick]);
    const other = useMemo(() => W.computeLeaderboard(W.RESULTS, { applyVoid: !voidOn }), [voidOn, tick]);
    const bracket = useMemo(() => W.bracket(), [tick]);

    // delta vs the other void state — visualises how the void rule reshuffles ranks
    const ranked = useMemo(() => {
      const otherRank = {};
      other.players.forEach((p) => (otherRank[p.player] = p.rank));
      return {
        ...data,
        players: data.players.map((p) => ({ ...p, delta: (otherRank[p.player] || p.rank) - p.rank })),
      };
    }, [data, other]);

    const leader = ranked.players[0];
    // "Alive" = still in contention. Before any real knockout round is played
    // (group stage ongoing) every non-voided team counts; once knockouts start,
    // only teams in a real KO round (R16+) stay alive.
    const KO_ROUNDS = ["R16", "QF", "SF", "Final", "Champion"];
    const koOn = ranked.players.some((p) => p.teams.some((t) => KO_ROUNDS.includes(t.reached)));
    const teamsAlive = ranked.players.reduce((s, p) => s + p.teams.filter((t) => !t.voided && (!koOn || KO_ROUNDS.includes(t.reached))).length, 0);
    const voidedCount = ranked.players.reduce((s, p) => s + p.teams.filter((t) => t.voided).length, 0);

    useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

    const updatedAt = loadedAt.toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });

    return (
      <div style={{ maxWidth: "var(--maxw-app)", margin: "0 auto", padding: "var(--gutter)" }}>
        <Header updatedAt={updatedAt} source={source} onRefresh={load} />

        {/* Summary strip */}
        <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", padding: "20px 0", marginTop: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <DS.Avatar name={leader.player} size={52} ring="gold" />
            <div>
              <div className="eyebrow" style={{ color: "var(--gold-400)" }}>Current leader</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "var(--fs-h2)", color: "var(--text-primary)", lineHeight: 1.05 }}>{leader.player}</div>
            </div>
          </div>
          <div style={{ width: 1, height: 44, background: "var(--border-subtle)" }}></div>
          <StatTile label="Top score" value={leader.total} unit="pts" tone="gold" />
          <StatTile label="Teams alive" value={teamsAlive} tone="pitch" />
          <StatTile label="Voided picks" value={voidedCount} tone="flare" />
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-tertiary)", fontWeight: 600 }}>Void rule</span>
            <button onClick={() => setVoidOn((v) => !v)} title="Toggle the void rule to see ranks move"
              style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 8px 6px 12px", borderRadius: "var(--r-pill)", border: `1px solid ${voidOn ? "rgba(255,67,97,0.4)" : "var(--border-default)"}`, background: voidOn ? "var(--danger-soft)" : "var(--surface-3)", cursor: "pointer", color: voidOn ? "var(--flare-400)" : "var(--text-tertiary)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: "0.04em", textTransform: "uppercase" }}>
              {voidOn ? "On" : "Off"}
              <span style={{ width: 34, height: 18, borderRadius: 999, background: voidOn ? "var(--flare-500)" : "var(--ink-600)", position: "relative", transition: "background var(--dur-base)" }}>
                <span style={{ position: "absolute", top: 2, left: voidOn ? 18 : 2, width: 14, height: 14, borderRadius: "50%", background: "#fff", transition: "left var(--dur-base) var(--ease-spring)" }}></span>
              </span>
            </button>
          </div>
        </div>

        {/* Tabs */}
        <nav style={{ display: "flex", gap: 4, padding: 4, background: "var(--surface-sunken)", border: "1px solid var(--border-subtle)", borderRadius: "var(--r-pill)", width: "fit-content", marginBottom: 20 }}>
          {TABS.map((t) => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 18px", borderRadius: "var(--r-pill)", border: "none", cursor: "pointer",
                background: tab === t.key ? "var(--grad-pitch)" : "transparent", color: tab === t.key ? "var(--text-on-accent)" : "var(--text-secondary)",
                fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "var(--fs-sm)", letterSpacing: "0.02em", textTransform: "uppercase", transition: "all var(--dur-fast) var(--ease-out)" }}>
              <i data-lucide={t.icon} style={{ width: 15, height: 15 }}></i>{t.label}
            </button>
          ))}
        </nav>

        {/* Views */}
        <main>
          {tab === "leaderboard" && <window.LeaderboardView data={ranked} />}
          {tab === "bracket" && <window.BracketView bracket={bracket} />}
          {tab === "rules" && <window.RulesView />}
        </main>

        <footer style={{ marginTop: 40, paddingTop: 18, borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
          <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-disabled)" }}>Placeholder data · wire to API-Sports (league 1, season 2026) via <code style={{ color: "var(--text-tertiary)" }}>WC26.fetchResults()</code></span>
          <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-disabled)" }}>9 players · 45 drafted teams · 3 undrafted</span>
        </footer>
      </div>
    );
  }

  window.MatchdayApp = App;
})();

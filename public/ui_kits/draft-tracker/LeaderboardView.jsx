/* Leaderboard view — ranked player rows with FLIP rank animation + expand. */
(function () {
  const React = window.React;
  const { useState, useRef, useLayoutEffect, useEffect } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const { CountryChip, RankBadge, Avatar, Badge, StageTrack } = DS;

  // The real knockout rounds (R32 is a provisional best-thirds marker, not a played KO round).
  const KO_ROUNDS = ["R16", "QF", "SF", "Final", "Champion"];

  // Knockouts have started once any drafted team has reached a real KO round.
  function koStarted(players) {
    return players.some((p) => p.teams.some((t) => KO_ROUNDS.includes(t.reached)));
  }

  // "Alive" = still in contention. During the group stage (before any knockout
  // is played) every non-voided team is alive. Once knockouts begin, a team is
  // alive only if it reached a real knockout round; group-stage exits drop out.
  function isAlive(team, koOn) {
    if (team.voided) return false;
    if (!koOn) return true;                 // group stage ongoing — everyone in contention
    return KO_ROUNDS.includes(team.reached); // knockouts underway — must be in one
  }

  function Breakdown({ team }) {
    const W = window.WC26;
    const rows = team.breakdown.length
      ? team.breakdown
      : [{ label: "Eliminated in group stage", pts: 0, stage: "GROUP" }];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 14, paddingTop: 4 }}>
        <StageTrack reached={team.reached || "GROUP"} size="md" />
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {rows.map((b, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <span style={{ fontSize: "var(--fs-sm)", color: team.voided ? "var(--text-disabled)" : "var(--text-secondary)", textDecoration: team.voided ? "line-through" : "none", textDecorationColor: "var(--flare-500)" }}>{b.label}</span>
              <span className="tnum" style={{ fontFamily: "var(--font-num)", fontWeight: 700, fontSize: "var(--fs-sm)", color: b.pts > 0 ? (team.voided ? "var(--text-disabled)" : "var(--pitch-400)") : "var(--text-tertiary)" }}>{b.pts > 0 ? "+" + b.pts : "0"}</span>
            </div>
          ))}
          {team.voided && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4, padding: "8px 10px", background: "var(--danger-soft)", border: "1px solid rgba(255,67,97,0.3)", borderRadius: "var(--r-sm)" }}>
              <i data-lucide="ban" style={{ width: 14, height: 14, color: "var(--flare-400)" }}></i>
              <span style={{ fontSize: "var(--fs-xs)", color: "var(--flare-400)" }}>Voided — an undrafted team finished better. {team.rawPoints > 0 ? team.rawPoints + " pts removed." : "No points were at stake."}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  function PlayerRow({ p, expanded, onToggle, ring, koOn }) {
    const liveTeams = p.teams.filter((t) => isAlive(t, koOn)).length;
    return (
      <div style={{
        background: p.rank === 1 ? "linear-gradient(100deg, var(--gold-soft), var(--surface-2) 45%)" : "var(--surface-2)",
        backgroundImage: p.rank === 1 ? undefined : "var(--grad-card)",
        border: `1px solid ${p.rank === 1 ? "rgba(255,194,71,0.35)" : expanded ? "var(--border-strong)" : "var(--border-subtle)"}`,
        borderRadius: "var(--r-lg)",
        boxShadow: p.rank === 1 ? "0 8px 30px -10px var(--gold-glow)" : "var(--shadow-card)",
        overflow: "hidden",
        transition: "border-color var(--dur-base) var(--ease-out)",
      }}>
        <div onClick={onToggle} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", cursor: "pointer" }}>
          <RankBadge rank={p.rank} size={44} />
          <Avatar name={p.player} size={42} ring={ring} />
          <div style={{ minWidth: 0, flex: "0 0 auto", width: 132 }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "var(--fs-h3)", letterSpacing: "-0.01em", color: "var(--text-primary)", lineHeight: 1.1 }}>{p.player}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 3 }}>
              <span style={{ width: 5, height: 5, borderRadius: "50%", background: liveTeams ? "var(--pitch-500)" : "var(--text-500)", boxShadow: liveTeams ? "0 0 6px var(--pitch-500)" : "none" }}></span>
              <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-tertiary)" }}>{liveTeams} alive</span>
            </div>
          </div>
          <div className="chip-rail" style={{ display: "flex", gap: 7, flex: 1, flexWrap: "wrap" }}>
            {p.teams.map((t) => (
              <CountryChip key={t.name} name={t.name} iso={t.iso} rawPoints={t.rawPoints} points={t.effectivePoints} stage={t.reached || "GROUP"} voided={t.voided} size="sm" />
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 3, marginLeft: "auto", flex: "none" }}>
            <span className="tnum" style={{ fontFamily: "var(--font-num)", fontWeight: 900, fontSize: "var(--fs-stat-lg)", lineHeight: 1, color: p.rank === 1 ? "var(--gold-400)" : "var(--text-primary)", letterSpacing: "-0.02em" }}>{p.total}</span>
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, color: "var(--text-tertiary)", letterSpacing: "0.08em" }}>PTS</span>
            <i data-lucide={expanded ? "chevron-up" : "chevron-down"} style={{ width: 18, height: 18, color: "var(--text-tertiary)", marginLeft: 6 }}></i>
          </div>
        </div>
        {expanded && (
          <div style={{ padding: "4px 18px 20px", borderTop: "1px solid var(--border-subtle)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "16px 28px", paddingTop: 16 }}>
              {p.teams.map((t) => (
                <div key={t.name} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <img src={t.iso ? `https://flagcdn.com/w80/${t.iso}.png` : ""} alt="" width={26} style={{ height: 17, objectFit: "cover", borderRadius: 3, boxShadow: "0 0 0 1px rgba(0,0,0,.4)", filter: t.voided ? "grayscale(.8)" : "none" }} />
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "var(--fs-h4)", color: t.voided ? "var(--text-tertiary)" : "var(--text-primary)" }}>{t.name}</span>
                    {t.voided ? <Badge tone="flare">{t.rawPoints > 0 ? "Void" : "Out"}</Badge> : <Badge tone="pitch" variant="solid">{t.effectivePoints} pts</Badge>}
                  </div>
                  <Breakdown team={t} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  function LeaderboardView({ data }) {
    const [expanded, setExpanded] = useState(null);
    const rowRefs = useRef({});
    const prevPos = useRef({});

    // FLIP: animate rows from their previous Y to the new one on reorder.
    useLayoutEffect(() => {
      Object.entries(rowRefs.current).forEach(([key, el]) => {
        if (!el) return;
        const now = el.getBoundingClientRect().top;
        const was = prevPos.current[key];
        if (was != null && Math.abs(was - now) > 1) {
          el.style.transition = "none";
          el.style.transform = `translateY(${was - now}px)`;
          requestAnimationFrame(() => {
            el.style.transition = "transform var(--dur-rank) var(--ease-spring)";
            el.style.transform = "";
          });
        }
      });
    });
    useLayoutEffect(() => {
      Object.entries(rowRefs.current).forEach(([key, el]) => { if (el) prevPos.current[key] = el.getBoundingClientRect().top; });
    });

    useEffect(() => { if (window.lucide) window.lucide.createIcons(); });

    const rings = { 1: "gold", 2: "silver", 3: "bronze" };
    const koOn = koStarted(data.players);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {data.players.map((p) => (
          <div key={p.player} ref={(el) => (rowRefs.current[p.player] = el)} className="lb-row-enter">
            <PlayerRow p={p} koOn={koOn} ring={rings[p.rank] || null} expanded={expanded === p.player} onToggle={() => setExpanded(expanded === p.player ? null : p.player)} />
          </div>
        ))}
      </div>
    );
  }

  window.LeaderboardView = LeaderboardView;
})();

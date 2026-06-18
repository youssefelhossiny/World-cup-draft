/* Rules view — scoring table + the voiding rule, in brand style. */
(function () {
  const React = window.React;
  const { useEffect } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const { Card, Badge } = DS;

  const GROUP_RULES = [
    { label: "Win your group", sub: "1st place", pts: 3, tone: "azure" },
    { label: "Runner-up", sub: "2nd place", pts: 2, tone: "azure" },
    { label: "Qualify 3rd", sub: "3rd & advances", pts: 1, tone: "azure" },
  ];
  const KO_RULES = [
    { label: "Round of 16", pts: 4, tone: "#38D0C4" },
    { label: "Quarter-final", pts: 5, tone: "var(--pitch-500)" },
    { label: "Semi-final", pts: 6, tone: "#9BE65A" },
    { label: "Final", pts: 7, tone: "var(--gold-500)" },
    { label: "Win the World Cup", pts: 8, tone: "var(--gold-400)" },
  ];

  function Line({ label, sub, pts, color }) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "11px 0", borderBottom: "1px solid var(--border-subtle)" }}>
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, boxShadow: `0 0 8px ${color}`, flex: "none" }}></span>
        <div style={{ flex: 1 }}>
          <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--fs-md)", color: "var(--text-primary)" }}>{label}</span>
          {sub && <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-tertiary)", marginLeft: 8 }}>{sub}</span>}
        </div>
        <span className="tnum" style={{ fontFamily: "var(--font-num)", fontWeight: 800, fontSize: "var(--fs-h3)", color: color }}>+{pts}</span>
      </div>
    );
  }

  function RulesView() {
    useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, alignItems: "start" }}>
        <Card>
          <div className="eyebrow" style={{ marginBottom: 4 }}>Group stage</div>
          <h3 style={{ fontSize: "var(--fs-h3)", marginBottom: 6 }}>Finishing points</h3>
          {GROUP_RULES.map((r) => <Line key={r.label} label={r.label} sub={r.sub} pts={r.pts} color="var(--azure-500)" />)}
        </Card>

        <Card accent="pitch">
          <div className="eyebrow" style={{ marginBottom: 4 }}>Knockout · cumulative</div>
          <h3 style={{ fontSize: "var(--fs-h3)", marginBottom: 6 }}>Stage bonuses</h3>
          {KO_RULES.map((r) => <Line key={r.label} label={r.label} pts={r.pts} color={r.tone} />)}
        </Card>

        <Card style={{ gridColumn: "1 / -1" }}>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center" }}>
            <div style={{ flex: "1 1 320px" }}>
              <div className="eyebrow" style={{ marginBottom: 6 }}>Worked example</div>
              <h3 style={{ fontSize: "var(--fs-h3)", marginBottom: 12 }}>Win your group <span style={{ color: "var(--text-tertiary)" }}>and</span> win the cup</h3>
              <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontFamily: "var(--font-num)", fontWeight: 800, fontSize: "var(--fs-h4)" }}>
                {[["3","azure"],["4","#38D0C4"],["5","var(--pitch-500)"],["6","#9BE65A"],["7","var(--gold-500)"],["8","var(--gold-400)"]].map(([n,c],i) => (
                  <React.Fragment key={i}>
                    <span style={{ color: c.startsWith("var")||c.startsWith("#") ? c : "var(--azure-500)" }}>{n}</span>
                    {i < 5 && <span style={{ color: "var(--text-disabled)" }}>+</span>}
                  </React.Fragment>
                ))}
                <span style={{ color: "var(--text-disabled)" }}>=</span>
                <span className="tnum" style={{ fontSize: "var(--fs-stat-md)", color: "var(--pitch-400)" }}>33</span>
              </div>
            </div>
            <div style={{ flex: "1 1 320px", padding: 16, background: "var(--danger-soft)", border: "1px solid rgba(255,67,97,0.3)", borderRadius: "var(--r-md)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <i data-lucide="ban" style={{ width: 18, height: 18, color: "var(--flare-400)" }}></i>
                <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "var(--fs-h4)", color: "var(--flare-400)", textTransform: "uppercase", letterSpacing: "0.04em" }}>The void rule</span>
              </div>
              <p style={{ fontSize: "var(--fs-md)", color: "var(--text-secondary)", lineHeight: 1.55 }}>If <strong style={{ color: "var(--text-primary)" }}>any undrafted team</strong> finishes better than one of your teams, that pick is <strong style={{ color: "var(--flare-400)" }}>voided</strong> — its points don't count. Drafting deep runners protects you.</p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  window.RulesView = RulesView;
})();

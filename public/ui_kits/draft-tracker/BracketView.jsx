/* Bracket / stage tracker — drafted teams grouped by furthest stage reached. */
(function () {
  const React = window.React;
  const { useEffect } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const { Avatar, Badge } = DS;

  const COLS = [
    { key: "Champion", label: "Champion", pts: "+8", color: "var(--gold-400)" },
    { key: "Final", label: "Final", pts: "+7", color: "var(--gold-500)" },
    { key: "SF", label: "Semi-final", pts: "+6", color: "#9BE65A" },
    { key: "QF", label: "Quarter-final", pts: "+5", color: "var(--pitch-500)" },
    { key: "R16", label: "Round of 16", pts: "+4", color: "#38D0C4" },
    { key: "R32", label: "Round of 32", pts: "—", color: "var(--azure-500)" },
    { key: "GROUP", label: "Out (group)", pts: "0", color: "var(--text-500)" },
  ];

  function TeamLine({ t }) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "7px 9px", background: "var(--surface-3)", border: "1px solid var(--border-subtle)", borderRadius: "var(--r-sm)", opacity: t.voided ? 0.5 : 1 }}>
        <img src={t.iso ? `https://flagcdn.com/w80/${t.iso}.png` : ""} alt="" width={24} style={{ height: 16, objectFit: "cover", borderRadius: 3, boxShadow: "0 0 0 1px rgba(0,0,0,.4)", filter: t.voided ? "grayscale(.8)" : "none" }} />
        <span style={{ flex: 1, fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "var(--fs-sm)", color: t.voided ? "var(--text-tertiary)" : "var(--text-primary)", textDecoration: t.voided && t.rawPoints > 0 ? "line-through" : "none", textDecorationColor: "var(--flare-500)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.name}</span>
        <Avatar name={t.owner} size={22} />
      </div>
    );
  }

  function BracketView({ bracket }) {
    useEffect(() => { if (window.lucide) window.lucide.createIcons(); });
    return (
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
          <i data-lucide="git-fork" style={{ width: 16, height: 16, color: "var(--text-tertiary)", transform: "rotate(90deg)" }}></i>
          <span style={{ fontSize: "var(--fs-sm)", color: "var(--text-tertiary)" }}>Every drafted country by the furthest stage it reached. Deeper runs score more.</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, alignItems: "start" }}>
          {COLS.map((c) => {
            const teams = (bracket[c.key] || []).slice().sort((a, b) => b.rawPoints - a.rawPoints);
            return (
              <div key={c.key} style={{ background: "var(--surface-2)", backgroundImage: "var(--grad-card)", border: "1px solid var(--border-subtle)", borderRadius: "var(--r-md)", padding: 12, boxShadow: "var(--shadow-card)" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <span style={{ width: 9, height: 9, borderRadius: "50%", background: c.color, boxShadow: `0 0 8px ${c.color}` }}></span>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 11, letterSpacing: "0.05em", textTransform: "uppercase", color: "var(--text-secondary)" }}>{c.label}</span>
                  </div>
                  <span className="tnum" style={{ fontFamily: "var(--font-num)", fontWeight: 700, fontSize: 11, color: c.color }}>{c.pts}</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {teams.length ? teams.map((t) => <TeamLine key={t.name} t={t} />)
                    : <span style={{ fontSize: "var(--fs-xs)", color: "var(--text-disabled)", padding: "4px 2px" }}>—</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  window.BracketView = BracketView;
})();

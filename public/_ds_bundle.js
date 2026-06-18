/* @ds-bundle: {"format":3,"namespace":"MatchdayWC26DraftTrackerDS_39674b","components":[{"name":"Avatar","sourcePath":"components/core/Avatar.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"CountryChip","sourcePath":"components/sport/CountryChip.jsx"},{"name":"RankBadge","sourcePath":"components/sport/RankBadge.jsx"},{"name":"StageTrack","sourcePath":"components/sport/StageTrack.jsx"},{"name":"StatTile","sourcePath":"components/sport/StatTile.jsx"}],"sourceHashes":{"components/core/Avatar.jsx":"efc97435e734","components/core/Badge.jsx":"bd8eda6debdd","components/core/Button.jsx":"bf92d367325c","components/core/Card.jsx":"cbd019af0cc5","components/sport/CountryChip.jsx":"7a415ab15c51","components/sport/RankBadge.jsx":"5aa4f7360497","components/sport/StageTrack.jsx":"1d8ae67b877b","components/sport/StatTile.jsx":"18e4fd2f8261","data/wc26.js":"471c3a7dfb5c","ui_kits/draft-tracker/App.jsx":"636643cd2dc8","ui_kits/draft-tracker/BracketView.jsx":"100fd899a23a","ui_kits/draft-tracker/LeaderboardView.jsx":"6b43ed605f37","ui_kits/draft-tracker/RulesView.jsx":"a67194f07311"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MatchdayWC26DraftTrackerDS_39674b = window.MatchdayWC26DraftTrackerDS_39674b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Deterministic vivid color per player name.
const PALETTE = ["#16E08A", "#4C8DFF", "#FFC247", "#FF4361", "#9BE65A", "#38D0C4", "#C08CFF", "#FF8A3D", "#5BE0C0"];
function hash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = h * 31 + str.charCodeAt(i) | 0;
  return Math.abs(h);
}

/**
 * Player identity monogram — initial on a deterministic team-color disc.
 * Optional podium ring (gold/silver/bronze) for the top three.
 */
function Avatar({
  name = "?",
  size = 40,
  ring = null,
  style = {},
  ...rest
}) {
  const bg = PALETTE[hash(name) % PALETTE.length];
  const rings = {
    gold: "var(--gold-500)",
    silver: "var(--silver-500)",
    bronze: "var(--bronze-500)"
  };
  const initial = name.trim().charAt(0).toUpperCase();
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      position: "relative",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      borderRadius: "50%",
      background: `radial-gradient(120% 120% at 30% 20%, ${bg}, color-mix(in oklab, ${bg} 62%, #000))`,
      color: "#04140c",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: size * 0.42,
      lineHeight: 1,
      flex: "none",
      boxShadow: ring ? `0 0 0 2px var(--bg-page), 0 0 0 4px ${rings[ring]}, 0 0 16px ${rings[ring]}` : "inset 0 1px 0 rgba(255,255,255,0.25)",
      ...style
    }
  }, rest), initial);
}
Object.assign(__ds_scope, { Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Compact pill label for stages, statuses and counts ("LIVE", "VOID",
 * "R16", "+3"). Solid or soft fill in any of the brand accent tones.
 */
function Badge({
  children,
  tone = "neutral",
  variant = "soft",
  size = "md",
  dot = false,
  icon = null,
  style = {},
  ...rest
}) {
  const tones = {
    pitch: {
      c: "var(--pitch-400)",
      bg: "var(--accent-soft)",
      solidBg: "var(--grad-pitch)",
      solidC: "var(--text-on-accent)"
    },
    gold: {
      c: "var(--gold-400)",
      bg: "var(--gold-soft)",
      solidBg: "var(--grad-gold)",
      solidC: "var(--text-on-gold)"
    },
    flare: {
      c: "var(--flare-400)",
      bg: "var(--danger-soft)",
      solidBg: "var(--grad-flare)",
      solidC: "#fff"
    },
    azure: {
      c: "var(--azure-400)",
      bg: "var(--info-soft)",
      solidBg: "var(--azure-500)",
      solidC: "#06131f"
    },
    neutral: {
      c: "var(--text-secondary)",
      bg: "rgba(255,255,255,0.06)",
      solidBg: "var(--surface-3)",
      solidC: "var(--text-primary)"
    }
  };
  const sizes = {
    sm: {
      height: 18,
      padding: "0 7px",
      fontSize: 10,
      gap: 4
    },
    md: {
      height: 22,
      padding: "0 9px",
      fontSize: "var(--fs-xs)",
      gap: 5
    },
    lg: {
      height: 28,
      padding: "0 12px",
      fontSize: "var(--fs-sm)",
      gap: 6
    }
  };
  const t = tones[tone] || tones.neutral;
  const solid = variant === "solid";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: sizes[size].gap,
      height: sizes[size].height,
      padding: sizes[size].padding,
      borderRadius: "var(--r-pill)",
      background: solid ? t.solidBg : t.bg,
      color: solid ? t.solidC : t.c,
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: sizes[size].fontSize,
      letterSpacing: "var(--ls-wide)",
      textTransform: "uppercase",
      lineHeight: 1,
      whiteSpace: "nowrap",
      border: solid ? "none" : "1px solid rgba(255,255,255,0.04)",
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: "50%",
      background: "currentColor",
      boxShadow: "0 0 8px currentColor"
    }
  }), icon, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Matchday primary action button. Sporty, bold, with pitch-green fill,
 * gold/danger/ghost variants, three sizes, and optional leading/trailing icon.
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      padding: "0 14px",
      height: 34,
      fontSize: "var(--fs-sm)"
    },
    md: {
      padding: "0 20px",
      height: 42,
      fontSize: "var(--fs-md)"
    },
    lg: {
      padding: "0 28px",
      height: 52,
      fontSize: "var(--fs-lg)"
    }
  };
  const variants = {
    primary: {
      background: "var(--grad-pitch)",
      color: "var(--text-on-accent)",
      boxShadow: "0 6px 18px -6px var(--pitch-glow)"
    },
    gold: {
      background: "var(--grad-gold)",
      color: "var(--text-on-gold)",
      boxShadow: "0 6px 18px -6px var(--gold-glow)"
    },
    danger: {
      background: "var(--grad-flare)",
      color: "#fff",
      boxShadow: "0 6px 18px -6px var(--flare-glow)"
    },
    secondary: {
      background: "var(--surface-3)",
      color: "var(--text-primary)",
      border: "1px solid var(--border-strong)"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-secondary)",
      border: "1px solid var(--border-default)"
    }
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    width: fullWidth ? "100%" : "auto",
    borderRadius: "var(--r-pill)",
    border: "none",
    fontFamily: "var(--font-display)",
    fontWeight: "var(--fw-bold)",
    letterSpacing: "var(--ls-tight)",
    textTransform: "uppercase",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "transform var(--dur-fast) var(--ease-out), filter var(--dur-fast) var(--ease-out)",
    whiteSpace: "nowrap",
    ...sizes[size],
    ...variants[variant],
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    style: base,
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.96)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.filter = "none";
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = "brightness(1.08)";
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Surface container with the Matchday dark-card treatment: subtle top
 * highlight gradient, hairline border, soft elevation. Optional accent
 * edge (left bar) and interactive hover lift.
 */
function Card({
  children,
  accent = null,
  // "pitch" | "gold" | "flare" | "azure"
  interactive = false,
  padding = "var(--space-5)",
  style = {},
  ...rest
}) {
  const accents = {
    pitch: "var(--pitch-500)",
    gold: "var(--gold-500)",
    flare: "var(--flare-500)",
    azure: "var(--azure-500)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: "relative",
      background: "var(--surface-2)",
      backgroundImage: "var(--grad-card)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--r-lg)",
      boxShadow: "var(--shadow-card)",
      padding,
      overflow: "hidden",
      transition: "transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
      cursor: interactive ? "pointer" : "default",
      ...style
    },
    onMouseEnter: e => {
      if (interactive) {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.borderColor = "var(--border-strong)";
      }
    },
    onMouseLeave: e => {
      if (interactive) {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.borderColor = "var(--border-subtle)";
      }
    }
  }, rest), accent && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      bottom: 0,
      width: 3,
      background: accents[accent],
      boxShadow: `0 0 16px ${accents[accent]}`
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/sport/CountryChip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const STAGE_TONE = {
  Champion: "var(--gold-500)",
  Final: "var(--gold-500)",
  SF: "#9BE65A",
  QF: "var(--pitch-500)",
  R16: "#38D0C4",
  R32: "var(--azure-500)",
  GROUP: "var(--text-500)"
};
const STAGE_SHORT = {
  Champion: "CHAMP",
  Final: "FINAL",
  SF: "SF",
  QF: "QF",
  R16: "R16",
  R32: "R32",
  GROUP: "GRP"
};

/**
 * Country chip — flag + name + points earned. The signature data unit of the
 * tracker. Renders a voided state (strikethrough + VOID flag) when an
 * undrafted team finished better. Flag comes from flagcdn via `iso`.
 */
function CountryChip({
  name,
  iso,
  points = 0,
  rawPoints = null,
  stage = "GROUP",
  voided = false,
  size = "md",
  style = {},
  ...rest
}) {
  const dims = {
    sm: {
      h: 30,
      flagW: 22,
      font: "var(--fs-sm)",
      pad: "0 8px 0 4px",
      gap: 7
    },
    md: {
      h: 38,
      flagW: 28,
      font: "var(--fs-md)",
      pad: "0 10px 0 5px",
      gap: 9
    },
    lg: {
      h: 46,
      flagW: 34,
      font: "var(--fs-lg)",
      pad: "0 14px 0 6px",
      gap: 11
    }
  }[size];
  const tone = STAGE_TONE[stage] || STAGE_TONE.GROUP;
  const shownPts = rawPoints != null ? rawPoints : points;
  const showVoidStrike = voided && shownPts > 0;
  return /*#__PURE__*/React.createElement("span", _extends({
    title: voided ? `${name} — voided (an undrafted team finished better)` : name,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: dims.gap,
      height: dims.h,
      padding: dims.pad,
      borderRadius: "var(--r-pill)",
      background: voided ? "rgba(255,67,97,0.07)" : "var(--surface-3)",
      border: `1px solid ${voided ? "rgba(255,67,97,0.30)" : "var(--border-default)"}`,
      opacity: voided && shownPts === 0 ? 0.55 : 1,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("img", {
    src: iso ? `https://flagcdn.com/w80/${iso}.png` : "",
    alt: "",
    width: dims.flagW,
    style: {
      height: dims.flagW * 0.66,
      width: dims.flagW,
      objectFit: "cover",
      borderRadius: 3,
      flex: "none",
      boxShadow: "0 0 0 1px rgba(0,0,0,0.4)",
      filter: voided ? "grayscale(0.8)" : "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-semibold)",
      fontSize: dims.font,
      color: voided ? "var(--text-tertiary)" : "var(--text-primary)",
      textDecoration: voided ? "line-through" : "none",
      textDecorationColor: "var(--flare-500)",
      whiteSpace: "nowrap"
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), showVoidStrike ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      fontFamily: "var(--font-num)",
      fontWeight: "var(--fw-bold)",
      fontSize: dims.font,
      color: "var(--text-disabled)",
      textDecoration: "line-through",
      textDecorationColor: "var(--flare-500)"
    }
  }, shownPts), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: 9,
      letterSpacing: "0.1em",
      color: "var(--flare-400)",
      background: "var(--danger-soft)",
      border: "1px solid rgba(255,67,97,0.4)",
      padding: "2px 5px",
      borderRadius: 4
    }
  }, "VOID")) : voided ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: 9,
      letterSpacing: "0.1em",
      color: "var(--text-tertiary)"
    }
  }, "OUT") : /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 5,
      height: 5,
      borderRadius: "50%",
      background: tone,
      boxShadow: `0 0 6px ${tone}`
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      fontFamily: "var(--font-num)",
      fontWeight: "var(--fw-extrabold)",
      fontSize: dims.font,
      color: shownPts > 0 ? "var(--text-primary)" : "var(--text-tertiary)"
    }
  }, shownPts)));
}
Object.assign(__ds_scope, { CountryChip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sport/CountryChip.jsx", error: String((e && e.message) || e) }); }

// components/sport/RankBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Leaderboard rank indicator. Medal treatment (gold/silver/bronze) for the
 * top three, plain numeral otherwise. Optional movement arrow for rank deltas.
 */
function RankBadge({
  rank,
  delta = 0,
  size = 44,
  style = {},
  ...rest
}) {
  const medals = {
    1: "var(--gold-500)",
    2: "var(--silver-500)",
    3: "var(--bronze-500)"
  };
  const medal = medals[rank];
  const arrow = delta > 0 ? "▲" : delta < 0 ? "▼" : "";
  const arrowColor = delta > 0 ? "var(--pitch-400)" : delta < 0 ? "var(--flare-400)" : "transparent";
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      flex: "none",
      borderRadius: "var(--r-md)",
      background: medal ? `linear-gradient(135deg, ${medal}, color-mix(in oklab, ${medal} 55%, #000))` : "var(--surface-3)",
      border: medal ? "none" : "1px solid var(--border-default)",
      color: medal ? "#1a1303" : "var(--text-secondary)",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-black)",
      fontSize: size * 0.46,
      lineHeight: 1,
      boxShadow: medal ? `0 4px 14px -4px ${medal}` : "none",
      fontVariantNumeric: "tabular-nums"
    }
  }, rank), delta !== 0 && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      flexDirection: "column",
      alignItems: "center",
      lineHeight: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      color: arrowColor
    }
  }, arrow), /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      fontFamily: "var(--font-num)",
      fontSize: 10,
      fontWeight: "var(--fw-bold)",
      color: arrowColor
    }
  }, Math.abs(delta))));
}
Object.assign(__ds_scope, { RankBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sport/RankBadge.jsx", error: String((e && e.message) || e) }); }

// components/sport/StageTrack.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// Stage rail: GROUP -> R16 -> QF -> SF -> FINAL -> CHAMP (R32 omitted; awards no points)
const STEPS = [{
  key: "GROUP",
  short: "GRP",
  color: "var(--azure-500)"
}, {
  key: "R16",
  short: "R16",
  color: "#38D0C4"
}, {
  key: "QF",
  short: "QF",
  color: "var(--pitch-500)"
}, {
  key: "SF",
  short: "SF",
  color: "#9BE65A"
}, {
  key: "Final",
  short: "FIN",
  color: "var(--gold-500)"
}, {
  key: "Champion",
  short: "CUP",
  color: "var(--gold-400)"
}];
const ORDER = ["GROUP", "R32", "R16", "QF", "SF", "Final", "Champion"];
const idx = s => ORDER.indexOf(s || "GROUP");

/**
 * Horizontal stage progress rail for one team — lights up each tier reached,
 * from the group stage to the trophy. The reached frontier is emphasised.
 */
function StageTrack({
  reached = "GROUP",
  labels = true,
  size = "md",
  style = {},
  ...rest
}) {
  const dim = {
    sm: {
      dot: 12,
      h: 2,
      font: 8
    },
    md: {
      dot: 16,
      h: 3,
      font: 9
    },
    lg: {
      dot: 20,
      h: 3,
      font: 10
    }
  }[size];
  const reachedI = idx(reached);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "flex-start",
      width: "100%",
      ...style
    }
  }, rest), STEPS.map((step, i) => {
    // map step.key to ORDER index (GROUP->0, R16->2, ...)
    const stepI = idx(step.key);
    const on = reachedI >= stepI;
    const isFrontier = on && (i === STEPS.length - 1 || reachedI < idx(STEPS[i + 1].key));
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: step.key
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: dim.dot,
        height: dim.dot,
        borderRadius: "50%",
        background: on ? step.color : "var(--surface-3)",
        border: on ? "none" : "1px solid var(--border-default)",
        boxShadow: isFrontier ? `0 0 0 3px var(--bg-page), 0 0 0 5px ${step.color}, 0 0 14px ${step.color}` : on ? `0 0 8px ${step.color}` : "none",
        transition: "all var(--dur-base) var(--ease-out)"
      }
    }), labels && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: "var(--fw-bold)",
        fontSize: dim.font,
        letterSpacing: "0.06em",
        color: on ? "var(--text-secondary)" : "var(--text-disabled)"
      }
    }, step.short)), i < STEPS.length - 1 && /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        height: dim.h,
        marginTop: dim.dot / 2 - dim.h / 2,
        borderRadius: 2,
        background: reachedI > stepI ? STEPS[i + 1].color : "var(--surface-3)",
        opacity: reachedI > stepI ? 0.7 : 1,
        transition: "background var(--dur-base) var(--ease-out)"
      }
    }));
  }));
}
Object.assign(__ds_scope, { StageTrack });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sport/StageTrack.jsx", error: String((e && e.message) || e) }); }

// components/sport/StatTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Big-number stat tile — a label/eyebrow over an oversized tabular numeral,
 * optionally tinted and with a unit suffix. Used in the hero summary strip.
 */
function StatTile({
  label,
  value,
  unit = null,
  tone = "default",
  align = "left",
  style = {},
  ...rest
}) {
  const tones = {
    default: "var(--text-primary)",
    pitch: "var(--pitch-400)",
    gold: "var(--gold-400)",
    flare: "var(--flare-400)",
    azure: "var(--azure-400)"
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: align === "center" ? "center" : "flex-start",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-xs)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: "var(--text-tertiary)"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      display: "inline-flex",
      alignItems: "baseline",
      gap: 4,
      fontFamily: "var(--font-num)",
      fontWeight: "var(--fw-black)",
      fontSize: "var(--fs-stat-lg)",
      lineHeight: 1,
      letterSpacing: "var(--ls-tight)",
      color: tones[tone] || tones.default
    }
  }, value, unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "0.45em",
      fontWeight: "var(--fw-bold)",
      color: "var(--text-tertiary)",
      letterSpacing: "var(--ls-wide)",
      textTransform: "uppercase"
    }
  }, unit)));
}
Object.assign(__ds_scope, { StatTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sport/StatTile.jsx", error: String((e && e.message) || e) }); }

// data/wc26.js
try { (() => {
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
    Maher: ["Spain", "Ecuador", "Sweden", "Australia", "Qatar"],
    Youssef: ["France", "Uruguay", "Türkiye", "Ghana", "New Zealand"],
    Muhammad: ["Portugal", "Morocco", "Senegal", "Saudi Arabia", "Jordan"],
    Arun: ["Argentina", "USA", "Mexico", "Bosnia & Herzegovina", "Uzbekistan"],
    Sam: ["Brazil", "Croatia", "Norway", "Scotland", "Tunisia"],
    Ibrahim: ["England", "Colombia", "Ivory Coast", "Paraguay", "South Africa"],
    Jadon: ["Belgium", "Switzerland", "Austria", "Egypt", "Cape Verde Islands"],
    Jack: ["Germany", "Netherlands", "South Korea", "Iran", "Congo DR"],
    Ben: ["Japan", "Canada", "Czechia", "Algeria", "Panama"]
  };

  // --- Scoring (cumulative). Matches the pool rules. ----------------------
  const SCORING = {
    groupRank: {
      1: 3,
      2: 2,
      3: 1
    },
    // 3rd only scores if it qualified
    roundReached: {
      "R16": 4,
      "QF": 5,
      "SF": 6,
      "Final": 7
    },
    champion: 8
  };

  // Stage order, low -> high. "R32" is played but awards no points.
  const STAGE_ORDER = ["GROUP", "R32", "R16", "QF", "SF", "Final", "Champion"];
  const STAGE_LABEL = {
    GROUP: "Group stage",
    R32: "Round of 32",
    R16: "Round of 16",
    QF: "Quarter-final",
    SF: "Semi-final",
    Final: "Final",
    Champion: "Champion"
  };

  // --- ISO codes for flags (flagcdn.com) ----------------------------------
  const ISO = {
    "Spain": "es",
    "Ecuador": "ec",
    "Sweden": "se",
    "Australia": "au",
    "Qatar": "qa",
    "France": "fr",
    "Uruguay": "uy",
    "Türkiye": "tr",
    "Ghana": "gh",
    "New Zealand": "nz",
    "Portugal": "pt",
    "Morocco": "ma",
    "Senegal": "sn",
    "Saudi Arabia": "sa",
    "Jordan": "jo",
    "Argentina": "ar",
    "USA": "us",
    "Mexico": "mx",
    "Bosnia & Herzegovina": "ba",
    "Uzbekistan": "uz",
    "Brazil": "br",
    "Croatia": "hr",
    "Norway": "no",
    "Scotland": "gb-sct",
    "Tunisia": "tn",
    "England": "gb-eng",
    "Colombia": "co",
    "Ivory Coast": "ci",
    "Paraguay": "py",
    "South Africa": "za",
    "Belgium": "be",
    "Switzerland": "ch",
    "Austria": "at",
    "Egypt": "eg",
    "Cape Verde Islands": "cv",
    "Germany": "de",
    "Netherlands": "nl",
    "South Korea": "kr",
    "Iran": "ir",
    "Congo DR": "cd",
    "Japan": "jp",
    "Canada": "ca",
    "Czechia": "cz",
    "Algeria": "dz",
    "Panama": "pa",
    "Denmark": "dk",
    "Poland": "pl",
    "Nigeria": "ng"
  };

  // --- RESULTS (placeholder snapshot). reached = furthest stage reached. ---
  //  group / groupRank from standings; reached null === out in group stage.
  //  Three UNDRAFTED teams (Denmark, Poland, Nigeria) drive the void rule.
  const RESULTS = {
    // --- knockout runners (all drafted) ---
    "Spain": {
      group: "A",
      groupRank: 1,
      reached: "Champion"
    },
    "Argentina": {
      group: "B",
      groupRank: 1,
      reached: "Final"
    },
    "Brazil": {
      group: "D",
      groupRank: 1,
      reached: "SF"
    },
    "France": {
      group: "C",
      groupRank: 1,
      reached: "SF"
    },
    "Portugal": {
      group: "E",
      groupRank: 1,
      reached: "QF"
    },
    "England": {
      group: "F",
      groupRank: 1,
      reached: "QF"
    },
    "Germany": {
      group: "G",
      groupRank: 1,
      reached: "QF"
    },
    "Netherlands": {
      group: "H",
      groupRank: 1,
      reached: "QF"
    },
    "Croatia": {
      group: "D",
      groupRank: 2,
      reached: "R16"
    },
    "Morocco": {
      group: "B",
      groupRank: 2,
      reached: "R16"
    },
    "USA": {
      group: "A",
      groupRank: 2,
      reached: "R16"
    },
    "Belgium": {
      group: "F",
      groupRank: 2,
      reached: "R16"
    },
    "Japan": {
      group: "H",
      groupRank: 2,
      reached: "R16"
    },
    "Uruguay": {
      group: "E",
      groupRank: 2,
      reached: "R16"
    },
    "Colombia": {
      group: "G",
      groupRank: 2,
      reached: "R16"
    },
    "Switzerland": {
      group: "C",
      groupRank: 2,
      reached: "R16"
    },
    // --- group winners / 2nds who fell in R32 (group pts only) ---
    "Mexico": {
      group: "I",
      groupRank: 1,
      reached: "R32"
    },
    "Senegal": {
      group: "J",
      groupRank: 1,
      reached: "R32"
    },
    "Ivory Coast": {
      group: "K",
      groupRank: 1,
      reached: "R32"
    },
    "Austria": {
      group: "L",
      groupRank: 1,
      reached: "R32"
    },
    "Türkiye": {
      group: "J",
      groupRank: 2,
      reached: "R32"
    },
    "Canada": {
      group: "L",
      groupRank: 2,
      reached: "R32"
    },
    // --- 3rd-place qualifiers (1 pt) who fell in R32 — VOID targets ---
    "Tunisia": {
      group: "A",
      groupRank: 3,
      reached: "R32"
    },
    "Saudi Arabia": {
      group: "B",
      groupRank: 3,
      reached: "R32"
    },
    "Scotland": {
      group: "C",
      groupRank: 3,
      reached: "R32"
    },
    "Ghana": {
      group: "E",
      groupRank: 3,
      reached: "R32"
    },
    "South Africa": {
      group: "H",
      groupRank: 3,
      reached: "R32"
    },
    "South Korea": {
      group: "I",
      groupRank: 3,
      reached: "R32"
    },
    "Norway": {
      group: "J",
      groupRank: 3,
      reached: "R32"
    },
    "Czechia": {
      group: "K",
      groupRank: 3,
      reached: "R32"
    },
    // --- group-stage exits (0 pts) ---
    "Qatar": {
      group: "A",
      groupRank: 4,
      reached: null
    },
    "Jordan": {
      group: "B",
      groupRank: 4,
      reached: null
    },
    "Panama": {
      group: "C",
      groupRank: 4,
      reached: null
    },
    "Cape Verde Islands": {
      group: "D",
      groupRank: 3,
      reached: null
    },
    "Uzbekistan": {
      group: "D",
      groupRank: 4,
      reached: null
    },
    "New Zealand": {
      group: "E",
      groupRank: 4,
      reached: null
    },
    "Iran": {
      group: "F",
      groupRank: 3,
      reached: null
    },
    "Congo DR": {
      group: "F",
      groupRank: 4,
      reached: null
    },
    "Egypt": {
      group: "G",
      groupRank: 3,
      reached: null
    },
    "Algeria": {
      group: "G",
      groupRank: 4,
      reached: null
    },
    "Bosnia & Herzegovina": {
      group: "H",
      groupRank: 4,
      reached: null
    },
    "Australia": {
      group: "I",
      groupRank: 4,
      reached: null
    },
    "Ecuador": {
      group: "J",
      groupRank: 4,
      reached: null
    },
    "Sweden": {
      group: "K",
      groupRank: 4,
      reached: null
    },
    "Paraguay": {
      group: "L",
      groupRank: 3,
      reached: null
    },
    // --- UNDRAFTED teams (drive the void rule) ---
    "Denmark": {
      group: "I",
      groupRank: 2,
      reached: "R32",
      undrafted: true
    },
    "Poland": {
      group: "K",
      groupRank: 2,
      reached: "R32",
      undrafted: true
    },
    "Nigeria": {
      group: "L",
      groupRank: 4,
      reached: null,
      undrafted: true
    }
  };

  // ---- helpers -----------------------------------------------------------
  const stageIdx = s => STAGE_ORDER.indexOf(s || "GROUP");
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
    const r = RESULTS[name] || {
      group: null,
      groupRank: null,
      reached: null
    };
    const breakdown = [];
    let pts = 0;

    // group rank points (3rd only if it qualified === reached R32+)
    const qualified = !!r.reached;
    let gp = 0;
    if (r.groupRank === 1) gp = SCORING.groupRank[1];else if (r.groupRank === 2) gp = SCORING.groupRank[2];else if (r.groupRank === 3 && qualified) gp = SCORING.groupRank[3];
    if (gp) {
      pts += gp;
      breakdown.push({
        label: `${ordinal(r.groupRank)} in Group ${r.group}`,
        pts: gp,
        stage: "GROUP"
      });
    }

    // cumulative knockout points (R32 awards none)
    const ri = stageIdx(r.reached);
    [["R16", "Reached Round of 16"], ["QF", "Reached Quarter-final"], ["SF", "Reached Semi-final"], ["Final", "Reached Final"]].forEach(([st, lbl]) => {
      if (ri >= stageIdx(st)) {
        pts += SCORING.roundReached[st];
        breakdown.push({
          label: lbl,
          pts: SCORING.roundReached[st],
          stage: st
        });
      }
    });
    if (r.reached === "Champion") {
      pts += SCORING.champion;
      breakdown.push({
        label: "Won the World Cup",
        pts: SCORING.champion,
        stage: "Champion"
      });
    }
    return {
      name,
      iso: ISO[name] || null,
      flag: flagUrl(name),
      ...r,
      qualified,
      rawPoints: pts,
      breakdown
    };
  }

  // ---- leaderboard -------------------------------------------------------
  function computeLeaderboard(results, opts) {
    const applyVoid = !opts || opts.applyVoid !== false; // default: void rule ON
    const src = results || RESULTS;
    // best advancement among undrafted teams = the void threshold
    const drafted = new Set(Object.values(DRAFT).flat());
    let bestUndrafted = -Infinity,
      bestUndraftedTeam = null;
    Object.keys(src).forEach(name => {
      if (src[name].undrafted || !drafted.has(name)) {
        const s = advScore(src[name]);
        if (s > bestUndrafted) {
          bestUndrafted = s;
          bestUndraftedTeam = name;
        }
      }
    });
    const players = Object.entries(DRAFT).map(([player, picks]) => {
      const teams = picks.map(name => {
        const t = scoreTeam(name);
        const voided = advScore(src[name] || {}) < bestUndrafted;
        const counted = voided && applyVoid;
        return {
          ...t,
          voided: counted,
          wouldVoid: voided,
          effectivePoints: counted ? 0 : t.rawPoints
        };
      });
      const total = teams.reduce((s, t) => s + t.effectivePoints, 0);
      return {
        player,
        teams,
        total
      };
    });
    players.sort((a, b) => b.total - a.total || b.teams.filter(t => !t.voided).length - a.teams.filter(t => !t.voided).length);
    // dense rank (ties share a rank)
    let rank = 0,
      prev = null;
    players.forEach((p, i) => {
      if (p.total !== prev) {
        rank = i + 1;
        prev = p.total;
      }
      p.rank = rank;
    });
    return {
      updatedAt: new Date().toISOString(),
      stage: "Knockout stage",
      voidThresholdTeam: bestUndraftedTeam,
      players
    };
  }

  // ---- bracket view: drafted teams alive at each stage -------------------
  function bracket() {
    const drafted = Object.values(DRAFT).flat();
    const owner = {};
    Object.entries(DRAFT).forEach(([p, picks]) => picks.forEach(t => owner[t] = p));
    const tiers = ["Champion", "Final", "SF", "QF", "R16", "R32", "GROUP"];
    const byTier = {};
    tiers.forEach(t => byTier[t] = []);
    drafted.forEach(name => {
      const t = scoreTeam(name);
      const tier = t.reached || "GROUP";
      byTier[tier].push({
        ...t,
        owner: owner[name]
      });
    });
    return byTier;
  }
  function ordinal(n) {
    return {
      1: "1st",
      2: "2nd",
      3: "3rd",
      4: "4th"
    }[n] || n + "th";
  }

  // ---- API hook (swap for live data) -------------------------------------
  // Replace the body to call api-sports.io and return a RESULTS-shaped object.
  async function fetchResults() {
    // Example shape only — returns the static snapshot for now.
    return RESULTS;
  }
  window.WC26 = {
    DRAFT,
    SCORING,
    RESULTS,
    ISO,
    STAGE_ORDER,
    STAGE_LABEL,
    flagUrl,
    scoreTeam,
    computeLeaderboard,
    bracket,
    fetchResults,
    advScore,
    ordinal
  };
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "data/wc26.js", error: String((e && e.message) || e) }); }

// ui_kits/draft-tracker/App.jsx
try { (() => {
/* Matchday Draft Tracker — app shell: header, tabs, summary strip, orchestration. */
(function () {
  const React = window.React;
  const {
    useState,
    useEffect,
    useMemo
  } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const {
    Button,
    Badge,
    StatTile
  } = DS;
  const W = window.WC26;
  const TABS = [{
    key: "leaderboard",
    label: "Leaderboard",
    icon: "trophy"
  }, {
    key: "bracket",
    label: "Bracket",
    icon: "git-fork"
  }, {
    key: "rules",
    label: "Rules",
    icon: "scroll-text"
  }];
  function Header({
    updatedAt
  }) {
    return /*#__PURE__*/React.createElement("header", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        flexWrap: "wrap",
        paddingBottom: 18,
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 44,
        height: 44,
        borderRadius: "var(--r-md)",
        background: "var(--grad-pitch)",
        boxShadow: "0 6px 18px -6px var(--pitch-glow)"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "trophy",
      style: {
        width: 24,
        height: 24,
        color: "var(--text-on-accent)"
      }
    })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 9
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 900,
        fontSize: "var(--fs-h2)",
        letterSpacing: "-0.02em",
        textTransform: "uppercase",
        color: "var(--text-primary)",
        lineHeight: 1
      }
    }, "Matchday"), /*#__PURE__*/React.createElement(Badge, {
      tone: "flare",
      variant: "solid",
      dot: true,
      size: "sm"
    }, "Live")), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 11,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: "var(--text-tertiary)",
        marginTop: 3
      }
    }, "World Cup 2026 \xB7 Draft Pool"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--text-tertiary)"
      }
    }, "Updated ", updatedAt), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      iconLeft: /*#__PURE__*/React.createElement("i", {
        "data-lucide": "refresh-cw",
        style: {
          width: 14,
          height: 14
        }
      })
    }, "Refresh")));
  }
  function App() {
    const [tab, setTab] = useState("leaderboard");
    const [voidOn, setVoidOn] = useState(true);
    const data = useMemo(() => W.computeLeaderboard(W.RESULTS, {
      applyVoid: voidOn
    }), [voidOn]);
    const other = useMemo(() => W.computeLeaderboard(W.RESULTS, {
      applyVoid: !voidOn
    }), [voidOn]);
    const bracket = useMemo(() => W.bracket(), []);

    // delta vs the other void state — visualises how the void rule reshuffles ranks
    const ranked = useMemo(() => {
      const otherRank = {};
      other.players.forEach(p => otherRank[p.player] = p.rank);
      return {
        ...data,
        players: data.players.map(p => ({
          ...p,
          delta: (otherRank[p.player] || p.rank) - p.rank
        }))
      };
    }, [data, other]);
    const leader = ranked.players[0];
    const teamsAlive = ranked.players.reduce((s, p) => s + p.teams.filter(t => !t.voided && t.reached && t.reached !== "GROUP" && t.reached !== "R32").length, 0);
    const voidedCount = ranked.players.reduce((s, p) => s + p.teams.filter(t => t.voided).length, 0);
    useEffect(() => {
      if (window.lucide) window.lucide.createIcons();
    });
    const updatedAt = new Date().toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: "var(--maxw-app)",
        margin: "0 auto",
        padding: "var(--gutter)"
      }
    }, /*#__PURE__*/React.createElement(Header, {
      updatedAt: updatedAt
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 24,
        flexWrap: "wrap",
        padding: "20px 0",
        marginTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(DS.Avatar, {
      name: leader.player,
      size: 52,
      ring: "gold"
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow",
      style: {
        color: "var(--gold-400)"
      }
    }, "Current leader"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 900,
        fontSize: "var(--fs-h2)",
        color: "var(--text-primary)",
        lineHeight: 1.05
      }
    }, leader.player))), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 1,
        height: 44,
        background: "var(--border-subtle)"
      }
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Top score",
      value: leader.total,
      unit: "pts",
      tone: "gold"
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Teams alive",
      value: teamsAlive,
      tone: "pitch"
    }), /*#__PURE__*/React.createElement(StatTile, {
      label: "Voided picks",
      value: voidedCount,
      tone: "flare"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: "auto",
        display: "flex",
        alignItems: "center",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--text-tertiary)",
        fontWeight: 600
      }
    }, "Void rule"), /*#__PURE__*/React.createElement("button", {
      onClick: () => setVoidOn(v => !v),
      title: "Toggle the void rule to see ranks move",
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 8px 6px 12px",
        borderRadius: "var(--r-pill)",
        border: `1px solid ${voidOn ? "rgba(255,67,97,0.4)" : "var(--border-default)"}`,
        background: voidOn ? "var(--danger-soft)" : "var(--surface-3)",
        cursor: "pointer",
        color: voidOn ? "var(--flare-400)" : "var(--text-tertiary)",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 12,
        letterSpacing: "0.04em",
        textTransform: "uppercase"
      }
    }, voidOn ? "On" : "Off", /*#__PURE__*/React.createElement("span", {
      style: {
        width: 34,
        height: 18,
        borderRadius: 999,
        background: voidOn ? "var(--flare-500)" : "var(--ink-600)",
        position: "relative",
        transition: "background var(--dur-base)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        top: 2,
        left: voidOn ? 18 : 2,
        width: 14,
        height: 14,
        borderRadius: "50%",
        background: "#fff",
        transition: "left var(--dur-base) var(--ease-spring)"
      }
    }))))), /*#__PURE__*/React.createElement("nav", {
      style: {
        display: "flex",
        gap: 4,
        padding: 4,
        background: "var(--surface-sunken)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--r-pill)",
        width: "fit-content",
        marginBottom: 20
      }
    }, TABS.map(t => /*#__PURE__*/React.createElement("button", {
      key: t.key,
      onClick: () => setTab(t.key),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "9px 18px",
        borderRadius: "var(--r-pill)",
        border: "none",
        cursor: "pointer",
        background: tab === t.key ? "var(--grad-pitch)" : "transparent",
        color: tab === t.key ? "var(--text-on-accent)" : "var(--text-secondary)",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: "var(--fs-sm)",
        letterSpacing: "0.02em",
        textTransform: "uppercase",
        transition: "all var(--dur-fast) var(--ease-out)"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": t.icon,
      style: {
        width: 15,
        height: 15
      }
    }), t.label))), /*#__PURE__*/React.createElement("main", null, tab === "leaderboard" && /*#__PURE__*/React.createElement(window.LeaderboardView, {
      data: ranked
    }), tab === "bracket" && /*#__PURE__*/React.createElement(window.BracketView, {
      bracket: bracket
    }), tab === "rules" && /*#__PURE__*/React.createElement(window.RulesView, null)), /*#__PURE__*/React.createElement("footer", {
      style: {
        marginTop: 40,
        paddingTop: 18,
        borderTop: "1px solid var(--border-subtle)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--text-disabled)"
      }
    }, "Placeholder data \xB7 wire to API-Sports (league 1, season 2026) via ", /*#__PURE__*/React.createElement("code", {
      style: {
        color: "var(--text-tertiary)"
      }
    }, "WC26.fetchResults()")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--text-disabled)"
      }
    }, "9 players \xB7 45 drafted teams \xB7 3 undrafted")));
  }
  window.MatchdayApp = App;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/draft-tracker/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/draft-tracker/BracketView.jsx
try { (() => {
/* Bracket / stage tracker — drafted teams grouped by furthest stage reached. */
(function () {
  const React = window.React;
  const {
    useEffect
  } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const {
    Avatar,
    Badge
  } = DS;
  const COLS = [{
    key: "Champion",
    label: "Champion",
    pts: "+8",
    color: "var(--gold-400)"
  }, {
    key: "Final",
    label: "Final",
    pts: "+7",
    color: "var(--gold-500)"
  }, {
    key: "SF",
    label: "Semi-final",
    pts: "+6",
    color: "#9BE65A"
  }, {
    key: "QF",
    label: "Quarter-final",
    pts: "+5",
    color: "var(--pitch-500)"
  }, {
    key: "R16",
    label: "Round of 16",
    pts: "+4",
    color: "#38D0C4"
  }, {
    key: "R32",
    label: "Round of 32",
    pts: "—",
    color: "var(--azure-500)"
  }, {
    key: "GROUP",
    label: "Out (group)",
    pts: "0",
    color: "var(--text-500)"
  }];
  function TeamLine({
    t
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "7px 9px",
        background: "var(--surface-3)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--r-sm)",
        opacity: t.voided ? 0.5 : 1
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: t.iso ? `https://flagcdn.com/w80/${t.iso}.png` : "",
      alt: "",
      width: 24,
      style: {
        height: 16,
        objectFit: "cover",
        borderRadius: 3,
        boxShadow: "0 0 0 1px rgba(0,0,0,.4)",
        filter: t.voided ? "grayscale(.8)" : "none"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: "var(--fs-sm)",
        color: t.voided ? "var(--text-tertiary)" : "var(--text-primary)",
        textDecoration: t.voided && t.rawPoints > 0 ? "line-through" : "none",
        textDecorationColor: "var(--flare-500)",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis"
      }
    }, t.name), /*#__PURE__*/React.createElement(Avatar, {
      name: t.owner,
      size: 22
    }));
  }
  function BracketView({
    bracket
  }) {
    useEffect(() => {
      if (window.lucide) window.lucide.createIcons();
    });
    return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 16
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "git-fork",
      style: {
        width: 16,
        height: 16,
        color: "var(--text-tertiary)",
        transform: "rotate(90deg)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-sm)",
        color: "var(--text-tertiary)"
      }
    }, "Every drafted country by the furthest stage it reached. Deeper runs score more.")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: 12,
        alignItems: "start"
      }
    }, COLS.map(c => {
      const teams = (bracket[c.key] || []).slice().sort((a, b) => b.rawPoints - a.rawPoints);
      return /*#__PURE__*/React.createElement("div", {
        key: c.key,
        style: {
          background: "var(--surface-2)",
          backgroundImage: "var(--grad-card)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--r-md)",
          padding: 12,
          boxShadow: "var(--shadow-card)"
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 10
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 7
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 9,
          height: 9,
          borderRadius: "50%",
          background: c.color,
          boxShadow: `0 0 8px ${c.color}`
        }
      }), /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: 11,
          letterSpacing: "0.05em",
          textTransform: "uppercase",
          color: "var(--text-secondary)"
        }
      }, c.label)), /*#__PURE__*/React.createElement("span", {
        className: "tnum",
        style: {
          fontFamily: "var(--font-num)",
          fontWeight: 700,
          fontSize: 11,
          color: c.color
        }
      }, c.pts)), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 6
        }
      }, teams.length ? teams.map(t => /*#__PURE__*/React.createElement(TeamLine, {
        key: t.name,
        t: t
      })) : /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: "var(--fs-xs)",
          color: "var(--text-disabled)",
          padding: "4px 2px"
        }
      }, "\u2014")));
    })));
  }
  window.BracketView = BracketView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/draft-tracker/BracketView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/draft-tracker/LeaderboardView.jsx
try { (() => {
/* Leaderboard view — ranked player rows with FLIP rank animation + expand. */
(function () {
  const React = window.React;
  const {
    useState,
    useRef,
    useLayoutEffect,
    useEffect
  } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const {
    CountryChip,
    RankBadge,
    Avatar,
    Badge,
    StageTrack
  } = DS;
  function Breakdown({
    team
  }) {
    const W = window.WC26;
    const rows = team.breakdown.length ? team.breakdown : [{
      label: "Eliminated in group stage",
      pts: 0,
      stage: "GROUP"
    }];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 14,
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement(StageTrack, {
      reached: team.reached || "GROUP",
      size: "md"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 6
      }
    }, rows.map((b, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-sm)",
        color: team.voided ? "var(--text-disabled)" : "var(--text-secondary)",
        textDecoration: team.voided ? "line-through" : "none",
        textDecorationColor: "var(--flare-500)"
      }
    }, b.label), /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        fontFamily: "var(--font-num)",
        fontWeight: 700,
        fontSize: "var(--fs-sm)",
        color: b.pts > 0 ? team.voided ? "var(--text-disabled)" : "var(--pitch-400)" : "var(--text-tertiary)"
      }
    }, b.pts > 0 ? "+" + b.pts : "0"))), team.voided && /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginTop: 4,
        padding: "8px 10px",
        background: "var(--danger-soft)",
        border: "1px solid rgba(255,67,97,0.3)",
        borderRadius: "var(--r-sm)"
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "ban",
      style: {
        width: 14,
        height: 14,
        color: "var(--flare-400)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--flare-400)"
      }
    }, "Voided \u2014 an undrafted team finished better. ", team.rawPoints > 0 ? team.rawPoints + " pts removed." : "No points were at stake."))));
  }
  function PlayerRow({
    p,
    expanded,
    onToggle,
    ring
  }) {
    const liveTeams = p.teams.filter(t => !t.voided && t.reached && t.reached !== "GROUP").length;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: p.rank === 1 ? "linear-gradient(100deg, var(--gold-soft), var(--surface-2) 45%)" : "var(--surface-2)",
        backgroundImage: p.rank === 1 ? undefined : "var(--grad-card)",
        border: `1px solid ${p.rank === 1 ? "rgba(255,194,71,0.35)" : expanded ? "var(--border-strong)" : "var(--border-subtle)"}`,
        borderRadius: "var(--r-lg)",
        boxShadow: p.rank === 1 ? "0 8px 30px -10px var(--gold-glow)" : "var(--shadow-card)",
        overflow: "hidden",
        transition: "border-color var(--dur-base) var(--ease-out)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: onToggle,
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "14px 16px",
        cursor: "pointer"
      }
    }, /*#__PURE__*/React.createElement(RankBadge, {
      rank: p.rank,
      size: 44
    }), /*#__PURE__*/React.createElement(Avatar, {
      name: p.player,
      size: 42,
      ring: ring
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 0,
        flex: "0 0 auto",
        width: 132
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: "var(--fs-h3)",
        letterSpacing: "-0.01em",
        color: "var(--text-primary)",
        lineHeight: 1.1
      }
    }, p.player), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 5,
        marginTop: 3
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: liveTeams ? "var(--pitch-500)" : "var(--text-500)",
        boxShadow: liveTeams ? "0 0 6px var(--pitch-500)" : "none"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--text-tertiary)"
      }
    }, liveTeams, " alive"))), /*#__PURE__*/React.createElement("div", {
      className: "chip-rail",
      style: {
        display: "flex",
        gap: 7,
        flex: 1,
        flexWrap: "wrap"
      }
    }, p.teams.map(t => /*#__PURE__*/React.createElement(CountryChip, {
      key: t.name,
      name: t.name,
      iso: t.iso,
      rawPoints: t.rawPoints,
      points: t.effectivePoints,
      stage: t.reached || "GROUP",
      voided: t.voided,
      size: "sm"
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "baseline",
        gap: 3,
        marginLeft: "auto",
        flex: "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        fontFamily: "var(--font-num)",
        fontWeight: 900,
        fontSize: "var(--fs-stat-lg)",
        lineHeight: 1,
        color: p.rank === 1 ? "var(--gold-400)" : "var(--text-primary)",
        letterSpacing: "-0.02em"
      }
    }, p.total), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 11,
        color: "var(--text-tertiary)",
        letterSpacing: "0.08em"
      }
    }, "PTS"), /*#__PURE__*/React.createElement("i", {
      "data-lucide": expanded ? "chevron-up" : "chevron-down",
      style: {
        width: 18,
        height: 18,
        color: "var(--text-tertiary)",
        marginLeft: 6
      }
    }))), expanded && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "4px 18px 20px",
        borderTop: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        gap: "16px 28px",
        paddingTop: 16
      }
    }, p.teams.map(t => /*#__PURE__*/React.createElement("div", {
      key: t.name,
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 9
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: t.iso ? `https://flagcdn.com/w80/${t.iso}.png` : "",
      alt: "",
      width: 26,
      style: {
        height: 17,
        objectFit: "cover",
        borderRadius: 3,
        boxShadow: "0 0 0 1px rgba(0,0,0,.4)",
        filter: t.voided ? "grayscale(.8)" : "none"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: "var(--fs-h4)",
        color: t.voided ? "var(--text-tertiary)" : "var(--text-primary)"
      }
    }, t.name), t.voided ? /*#__PURE__*/React.createElement(Badge, {
      tone: "flare"
    }, t.rawPoints > 0 ? "Void" : "Out") : /*#__PURE__*/React.createElement(Badge, {
      tone: "pitch",
      variant: "solid"
    }, t.effectivePoints, " pts")), /*#__PURE__*/React.createElement(Breakdown, {
      team: t
    }))))));
  }
  function LeaderboardView({
    data
  }) {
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
      Object.entries(rowRefs.current).forEach(([key, el]) => {
        if (el) prevPos.current[key] = el.getBoundingClientRect().top;
      });
    });
    useEffect(() => {
      if (window.lucide) window.lucide.createIcons();
    });
    const rings = {
      1: "gold",
      2: "silver",
      3: "bronze"
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        gap: 10
      }
    }, data.players.map(p => /*#__PURE__*/React.createElement("div", {
      key: p.player,
      ref: el => rowRefs.current[p.player] = el,
      className: "lb-row-enter"
    }, /*#__PURE__*/React.createElement(PlayerRow, {
      p: p,
      ring: rings[p.rank] || null,
      expanded: expanded === p.player,
      onToggle: () => setExpanded(expanded === p.player ? null : p.player)
    }))));
  }
  window.LeaderboardView = LeaderboardView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/draft-tracker/LeaderboardView.jsx", error: String((e && e.message) || e) }); }

// ui_kits/draft-tracker/RulesView.jsx
try { (() => {
/* Rules view — scoring table + the voiding rule, in brand style. */
(function () {
  const React = window.React;
  const {
    useEffect
  } = React;
  const DS = window.MatchdayWC26DraftTrackerDS_39674b;
  const {
    Card,
    Badge
  } = DS;
  const GROUP_RULES = [{
    label: "Win your group",
    sub: "1st place",
    pts: 3,
    tone: "azure"
  }, {
    label: "Runner-up",
    sub: "2nd place",
    pts: 2,
    tone: "azure"
  }, {
    label: "Qualify 3rd",
    sub: "3rd & advances",
    pts: 1,
    tone: "azure"
  }];
  const KO_RULES = [{
    label: "Round of 16",
    pts: 4,
    tone: "#38D0C4"
  }, {
    label: "Quarter-final",
    pts: 5,
    tone: "var(--pitch-500)"
  }, {
    label: "Semi-final",
    pts: 6,
    tone: "#9BE65A"
  }, {
    label: "Final",
    pts: 7,
    tone: "var(--gold-500)"
  }, {
    label: "Win the World Cup",
    pts: 8,
    tone: "var(--gold-400)"
  }];
  function Line({
    label,
    sub,
    pts,
    color
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 0",
        borderBottom: "1px solid var(--border-subtle)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 8,
        height: 8,
        borderRadius: "50%",
        background: color,
        boxShadow: `0 0 8px ${color}`,
        flex: "none"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        fontSize: "var(--fs-md)",
        color: "var(--text-primary)"
      }
    }, label), sub && /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: "var(--fs-xs)",
        color: "var(--text-tertiary)",
        marginLeft: 8
      }
    }, sub)), /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        fontFamily: "var(--font-num)",
        fontWeight: 800,
        fontSize: "var(--fs-h3)",
        color: color
      }
    }, "+", pts));
  }
  function RulesView() {
    useEffect(() => {
      if (window.lucide) window.lucide.createIcons();
    });
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 16,
        alignItems: "start"
      }
    }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow",
      style: {
        marginBottom: 4
      }
    }, "Group stage"), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: "var(--fs-h3)",
        marginBottom: 6
      }
    }, "Finishing points"), GROUP_RULES.map(r => /*#__PURE__*/React.createElement(Line, {
      key: r.label,
      label: r.label,
      sub: r.sub,
      pts: r.pts,
      color: "var(--azure-500)"
    }))), /*#__PURE__*/React.createElement(Card, {
      accent: "pitch"
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow",
      style: {
        marginBottom: 4
      }
    }, "Knockout \xB7 cumulative"), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: "var(--fs-h3)",
        marginBottom: 6
      }
    }, "Stage bonuses"), KO_RULES.map(r => /*#__PURE__*/React.createElement(Line, {
      key: r.label,
      label: r.label,
      pts: r.pts,
      color: r.tone
    }))), /*#__PURE__*/React.createElement(Card, {
      style: {
        gridColumn: "1 / -1"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 20,
        flexWrap: "wrap",
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "1 1 320px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "eyebrow",
      style: {
        marginBottom: 6
      }
    }, "Worked example"), /*#__PURE__*/React.createElement("h3", {
      style: {
        fontSize: "var(--fs-h3)",
        marginBottom: 12
      }
    }, "Win your group ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-tertiary)"
      }
    }, "and"), " win the cup"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        flexWrap: "wrap",
        fontFamily: "var(--font-num)",
        fontWeight: 800,
        fontSize: "var(--fs-h4)"
      }
    }, [["3", "azure"], ["4", "#38D0C4"], ["5", "var(--pitch-500)"], ["6", "#9BE65A"], ["7", "var(--gold-500)"], ["8", "var(--gold-400)"]].map(([n, c], i) => /*#__PURE__*/React.createElement(React.Fragment, {
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: c.startsWith("var") || c.startsWith("#") ? c : "var(--azure-500)"
      }
    }, n), i < 5 && /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-disabled)"
      }
    }, "+"))), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-disabled)"
      }
    }, "="), /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        fontSize: "var(--fs-stat-md)",
        color: "var(--pitch-400)"
      }
    }, "33"))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "1 1 320px",
        padding: 16,
        background: "var(--danger-soft)",
        border: "1px solid rgba(255,67,97,0.3)",
        borderRadius: "var(--r-md)"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 8,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("i", {
      "data-lucide": "ban",
      style: {
        width: 18,
        height: 18,
        color: "var(--flare-400)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: "var(--fs-h4)",
        color: "var(--flare-400)",
        textTransform: "uppercase",
        letterSpacing: "0.04em"
      }
    }, "The void rule")), /*#__PURE__*/React.createElement("p", {
      style: {
        fontSize: "var(--fs-md)",
        color: "var(--text-secondary)",
        lineHeight: 1.55
      }
    }, "If ", /*#__PURE__*/React.createElement("strong", {
      style: {
        color: "var(--text-primary)"
      }
    }, "any undrafted team"), " finishes better than one of your teams, that pick is ", /*#__PURE__*/React.createElement("strong", {
      style: {
        color: "var(--flare-400)"
      }
    }, "voided"), " \u2014 its points don't count. Drafting deep runners protects you.")))));
  }
  window.RulesView = RulesView;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/draft-tracker/RulesView.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.CountryChip = __ds_scope.CountryChip;

__ds_ns.RankBadge = __ds_scope.RankBadge;

__ds_ns.StageTrack = __ds_scope.StageTrack;

__ds_ns.StatTile = __ds_scope.StatTile;

})();

// World Cup 2026 draft pool — players, picks, and scoring config.
// Team names here are the CANONICAL names as they appear in the API-Sports
// standings (league=1, season=2026). Aliases below map odd cases.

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

// Maps the draft spelling -> the exact API team name when they differ.
// Keys are lowercased. Used to normalise both directions.
const ALIASES = {
  "turkiye": "Türkiye",
  "türkiye": "Türkiye",
  "cabo verde": "Cape Verde Islands",
  "cape verde": "Cape Verde Islands",
  "dr congo": "Congo DR",
  "congo dr": "Congo DR",
  "bosnia": "Bosnia & Herzegovina",
  "usa": "USA",
};

// Scoring rules (cumulative).
const SCORING = {
  // Group-stage finishing position (only top 3 of each group score here).
  groupRank: { 1: 3, 2: 2, 3: 1 },
  // Points for *reaching* a given knockout round (cumulative as they advance).
  roundReached: {
    "Round of 16": 4,
    "Quarter-finals": 5,
    "Semi-finals": 6,
    "Final": 7,
  },
  champion: 8,
};

module.exports = { DRAFT, ALIASES, SCORING };

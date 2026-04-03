export const teams = {
  LAL: { id: "LAL", name: "Los Angeles Lakers", color: "#FDB927", strength: 85, logo: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Los_Angeles_Lakers_logo.svg"},
  BOS: { id: "BOS", name: "Boston Celtics", color: "#007A33", strength: 90, logo: "https://upload.wikimedia.org/wikipedia/en/8/8f/Boston_Celtics.svg"},
  GSW: { id: "GSW", name: "Golden State Warriors", color: "#1D428A", strength: 80, logo: "https://upload.wikimedia.org/wikipedia/en/0/01/Golden_State_Warriors_logo.svg"},
  MIA: { id: "MIA", name: "Miami Heat", color: "#98002E", strength: 82, logo: "https://upload.wikimedia.org/wikipedia/en/d/db/Miami_Heat_logo.svg"},
};

export const initialMatches = [
  {
    id: 1,
    homeTeam: "LAL",
    awayTeam: "BOS",
    homeScore: 88,
    awayScore: 92,
    quarter: "4th",
    timeRemaining: "5:30",
    status: "LIVE",
    momentumMap: [
      { time: "1Q", LAL: 25, BOS: 22 },
      { time: "2Q", LAL: 50, BOS: 48 },
      { time: "3Q", LAL: 72, BOS: 75 },
      { time: "Now", LAL: 88, BOS: 92 }
    ]
  },
  {
    id: 2,
    homeTeam: "GSW",
    awayTeam: "MIA",
    homeScore: 105,
    awayScore: 100,
    quarter: "4th",
    timeRemaining: "2:15",
    status: "LIVE",
    momentumMap: [
      { time: "1Q", GSW: 28, MIA: 30 },
      { time: "2Q", GSW: 55, MIA: 50 },
      { time: "3Q", GSW: 85, MIA: 78 },
      { time: "Now", GSW: 105, MIA: 100 }
    ]
  }
];

export const initialPlayers = [
  { id: 1, name: "LeBron James", team: "LAL", pts: 28, ast: 8, reb: 7, stl: 1, blk: 1, image: "https://cdn.nba.com/headshots/nba/latest/1040x760/2544.png" },
  { id: 2, name: "Anthony Davis", team: "LAL", pts: 22, ast: 3, reb: 12, stl: 2, blk: 3, image: "https://cdn.nba.com/headshots/nba/latest/1040x760/203076.png" },
  { id: 3, name: "Jayson Tatum", team: "BOS", pts: 31, ast: 5, reb: 9, stl: 1, blk: 0, image: "https://cdn.nba.com/headshots/nba/latest/1040x760/1628369.png" },
  { id: 4, name: "Jaylen Brown", team: "BOS", pts: 25, ast: 4, reb: 5, stl: 2, blk: 1, image: "https://cdn.nba.com/headshots/nba/latest/1040x760/1627759.png" },
  { id: 5, name: "Stephen Curry", team: "GSW", pts: 35, ast: 6, reb: 4, stl: 1, blk: 0, image: "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png" },
  { id: 6, name: "Jimmy Butler", team: "MIA", pts: 24, ast: 5, reb: 6, stl: 3, blk: 0, image: "https://cdn.nba.com/headshots/nba/latest/1040x760/202710.png" },
];

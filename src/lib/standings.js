import { subscribe } from "./liveState";

/* =========================
   CREATE EMPTY TABLE
========================= */
function createTable(matches) {
  const table = {};

  matches.forEach(m => {
    if (!table[m.home]) {
      table[m.home] = initTeam(m.home, m.group);
    }
    if (!table[m.away]) {
      table[m.away] = initTeam(m.away, m.group);
    }
  });

  return table;
}

function initTeam(name, group) {
  return {
    team: name,
    group,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    gf: 0,
    ga: 0,
    points: 0
  };
}

/* =========================
   CALCULATE STANDINGS
========================= */
function calculate(matches) {

  const table = createTable(matches);

  matches.forEach(m => {

    if (!m.played) return;

    const home = table[m.home];
    const away = table[m.away];

    home.played++;
    away.played++;

    home.gf += m.homeScore;
    home.ga += m.awayScore;

    away.gf += m.awayScore;
    away.ga += m.homeScore;

    if (m.homeScore > m.awayScore) {
      home.wins++;
      home.points += 3;
      away.losses++;
    } else if (m.awayScore > m.homeScore) {
      away.wins++;
      away.points += 3;
      home.losses++;
    } else {
      home.draws++;
      away.draws++;
      home.points += 1;
      away.points += 1;
    }
  });

  return Object.values(table).sort((a, b) => {
    const gdA = a.gf - a.ga;
    const gdB = b.gf - b.ga;

    return b.points - a.points || gdB - gdA || b.gf - a.gf;
  });
}

/* =========================
   LIVE EXPORT (IMPORTANT)
========================= */
export function subscribeStandings(callback) {
  return subscribe(matches => {
    callback(calculate(matches));
  });
}
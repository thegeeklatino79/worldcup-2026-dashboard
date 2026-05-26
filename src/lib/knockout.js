import { subscribeStandings } from "./standings";

/* =========================
   GET TOP 2 FROM EACH GROUP
========================= */
function getQualified(standings) {

  const groups = {};

  standings.forEach(team => {
    if (!groups[team.group]) groups[team.group] = [];
    if (groups[team.group].length < 2) {
      groups[team.group].push(team.team);
    }
  });

  return Object.values(groups).flat();
}

/* =========================
   GENERATE ROUND OF 16
========================= */
function buildKnockout(qualified) {

  const matches = [];

  for (let i = 0; i < 8; i++) {
    matches.push({
      id: i + 1,
      round: "Round of 16",
      home: qualified[i],
      away: qualified[qualified.length - 1 - i],
      homeScore: 0,
      awayScore: 0
    });
  }

  return matches;
}

/* =========================
   LIVE KNOCKOUT SUBSCRIPTION
========================= */
export function subscribeKnockout(callback) {

  subscribeStandings(standings => {

    const qualified = getQualified(standings);

    const knockout = buildKnockout(qualified);

    callback(knockout);
  });

}
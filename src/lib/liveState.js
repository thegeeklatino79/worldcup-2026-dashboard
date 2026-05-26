import { generateGroupMatches } from "./schedule";

/* =========================
   GLOBAL IN-MEMORY STATE
========================= */

let matches = generateGroupMatches().map((m, i) => ({
  ...m,
  id: i,
  homeScore: 0,
  awayScore: 0,
  played: false
}));

let listeners = [];

/* =========================
   SUBSCRIBE SYSTEM (LIVE UPDATES)
========================= */
export function subscribe(callback) {
  listeners.push(callback);
  callback(matches);

  return () => {
    listeners = listeners.filter(l => l !== callback);
  };
}

function notify() {
  listeners.forEach(cb => cb(matches));
}

/* =========================
   GET MATCHES
========================= */
export function getMatches() {
  return matches;
}

/* =========================
   UPDATE SCORE
========================= */
export function updateScore(id, homeScore, awayScore) {
  matches = matches.map(m =>
    m.id === id
      ? {
          ...m,
          homeScore,
          awayScore,
          played: true
        }
      : m
  );

  notify();
}

/* =========================
   RESET
========================= */
export function resetMatches() {
  matches = generateGroupMatches().map((m, i) => ({
    ...m,
    id: i,
    homeScore: 0,
    awayScore: 0,
    played: false
  }));

  notify();
}
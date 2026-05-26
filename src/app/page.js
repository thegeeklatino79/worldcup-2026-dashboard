"use client";

import { subscribeKnockout } from "../lib/knockout";
import { useEffect, useState } from "react";
import { subscribe } from "../lib/liveState";
import { subscribeStandings } from "../lib/standings";

export default function Home() {

  const [matches, setMatches] = useState([]);
  const [standings, setStandings] = useState([]);
  const [knockout, setKnockout] = useState([]);

  useEffect(() => {
    const unsub1 = subscribe(setMatches);
    const unsub2 = subscribeStandings(setStandings);
    const unsub3 = subscribeKnockout(setKnockout);

return () => {
  unsub1();
  unsub2();
  unsub3();
};
  }, []);

  return (
    <div style={{
      padding: "40px",
      background: "#07111f",
      color: "white",
      fontFamily: "Arial",
      minHeight: "100vh"
    }}>

      <h1>⚽ FIFA World Cup Live System</h1>

      {/* MATCHES */}
      <h2>Live Matches</h2>

      {matches.slice(0, 10).map(m => (
        <a
          key={m.id}
          href={`/match/${m.id}`}
          style={{
            display: "block",
            background: "#10213d",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            textDecoration: "none",
            color: "white"
          }}
        >
          {m.group} — {m.home} {m.homeScore} - {m.awayScore} {m.away}
        </a>
      ))}

      {/* STANDINGS */}
      <h2 style={{ marginTop: "30px" }}>
        Live Standings
      </h2>

      <table style={{
        width: "100%",
        background: "#10213d",
        borderRadius: "10px",
        padding: "10px"
      }}>

        <thead>
          <tr>
            <th>Team</th>
            <th>Pts</th>
            <th>GF</th>
            <th>GA</th>
          </tr>
        </thead>

        <tbody>
          {standings.slice(0, 10).map((t, i) => (
            <tr key={i}>
              <td>{t.team}</td>
              <td>{t.points}</td>
              <td>{t.gf}</td>
              <td>{t.ga}</td>
            </tr>
          ))}
        </tbody>

      </table>
      <h2 style={{ marginTop: "30px" }}>
  🏆 Knockout Stage (Live)
</h2>

{knockout.map(m => (
  <div
    key={m.id}
    style={{
      background: "#1a2d4a",
      padding: "10px",
      marginBottom: "10px",
      borderRadius: "8px"
    }}
  >
    <b>{m.round}</b><br />
    {m.home} vs {m.away}
  </div>
))}

    </div>
  );
}
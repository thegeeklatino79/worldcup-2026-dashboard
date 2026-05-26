"use client";

import { getMatches, updateScore } from "../../../lib/liveState";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MatchPage({ params }) {

  const router = useRouter();

  const match = getMatches().find(m => m.id == params.id);

  const [home, setHome] = useState(match?.homeScore || 0);
  const [away, setAway] = useState(match?.awayScore || 0);

  if (!match) {
    return <div style={{ color: "white", padding: 40 }}>Match not found</div>;
  }

  function save() {
    updateScore(match.id, Number(home), Number(away));
    router.push("/");
  }

  return (
    <div style={{
      padding: "40px",
      fontFamily: "Arial",
      background: "#07111f",
      color: "white",
      minHeight: "100vh"
    }}>

      <h1>⚽ Match Details</h1>

      <h2>{match.home} vs {match.away}</h2>

      <div style={{ marginTop: "20px" }}>
        <input
          value={home}
          onChange={e => setHome(e.target.value)}
          style={{ padding: "10px", marginRight: "10px" }}
        />

        <input
          value={away}
          onChange={e => setAway(e.target.value)}
          style={{ padding: "10px" }}
        />
      </div>

      <button
        onClick={save}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#00bfff",
          border: "none",
          cursor: "pointer"
        }}
      >
        Save Score
      </button>

    </div>
  );
}
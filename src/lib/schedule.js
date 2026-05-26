import { groups } from "../data/groups";

export function generateGroupMatches() {

  const allMatches = [];

  const matchups = [
    [0,1],
    [0,2],
    [0,3],
    [1,2],
    [1,3],
    [2,3]
  ];

  for (let group in groups) {

    const teams = groups[group];

    matchups.forEach(pair => {

      allMatches.push({
        group,
        home: teams[pair[0]],
        away: teams[pair[1]],
        venue: "TBD"
      });

    });

  }

  return allMatches;
}
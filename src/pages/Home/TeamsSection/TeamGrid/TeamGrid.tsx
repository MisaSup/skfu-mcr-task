import { useState } from "react";
import TeamChip from "../TeamChip/TeamChip.js";
import type { Component } from "../../../../shared/lib/components/types.js";

type Team = {
  teamName: string;
  color: string;
};

const teams: Team[] = [
  { teamName: "Ferrari", color: "red" },
  { teamName: "Red Bull", color: "orange" },
  { teamName: "Mercedes", color: "silver" },
  { teamName: "McLaren", color: "papaya" },
  { teamName: "Aston Martin", color: "green" },
  { teamName: "Alpine", color: "blue" },
];

const TeamsGrid: Component = () => {
  const [query, setQuery] = useState("");
  const shown = teams.filter((team) =>
    team.teamName.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <label>
        Поиск команды{" "}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Ferrari"
        />
      </label>
      <p aria-live="polite">Найдено команд: {shown.length}</p>
      <div className="team-grid" role="list">
        {shown.map((team) => (
          <TeamChip key={team.teamName} {...team} />
        ))}
      </div>
    </>
  );
};

export default TeamsGrid;

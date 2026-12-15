import TeamChip from "../TeamChip/TeamChip.js";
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

export default function TeamGrid() {
  return (
    <div className="team-grid" role="list">
      {teams.map((team) => (
        <TeamChip key={team.teamName} {...team} />
      ))}
    </div>
  );
}

export default function TeamChip({
  color,
  teamName,
}: {
  color: string;
  teamName: string;
}) {
  return (
    <div className={`team-chip team-chip--${color}`} role="listitem">
      <span className="team-chip__stripe" aria-hidden="true"></span>
      {teamName}
    </div>
  );
}

import TeamsGrid from "./TeamGrid/TeamGrid.js";
export default function TeamsSection() {
  return (
    <section aria-labelledby="teams-title">
      <h2 className="section-title" id="teams-title">
        Команды сезона
      </h2>
      <TeamsGrid />
    </section>
  );
}

export default function MainContent() {
  return `<main class="content">
      <section class="hero" aria-labelledby="hero-title">
        <img class="hero__img" src="assets/hero.svg" alt="Болид Формулы-1 на трассе">
        <div class="hero__body">
          <h1 class="hero__title" id="hero-title">Стань частью <span>Pit Lane</span></h1>
          <p class="hero__text">Анкета болельщика Формулы-1: расскажи о своей команде, пилоте и любви к гонкам.</p>
          <div class="btn-row">
            <a class="btn btn--ghost" href="profile.html">Мой профиль</a> 
          </div>
        </div>
      </section>

      <section aria-labelledby="teams-title">
        <h2 class="section-title" id="teams-title">Команды сезона</h2>
        <div class="team-grid" role="list">
          <div class="team-chip team-chip--red" role="listitem">
            <span class="team-chip__stripe" aria-hidden="true"></span>
            Ferrari
          </div>
          <div class="team-chip team-chip--orange" role="listitem">
            <span class="team-chip__stripe" aria-hidden="true"></span>
            Red Bull
          </div>
          <div class="team-chip team-chip--silver" role="listitem">
            <span class="team-chip__stripe" aria-hidden="true"></span>
            Mercedes
          </div>
          <div class="team-chip team-chip--papaya" role="listitem">
            <span class="team-chip__stripe" aria-hidden="true"></span>
            McLaren
          </div>
          <div class="team-chip team-chip--green" role="listitem">
            <span class="team-chip__stripe" aria-hidden="true"></span>
            Aston Martin
          </div>
          <div class="team-chip team-chip--blue" role="listitem">
            <span class="team-chip__stripe" aria-hidden="true"></span>
            Alpine
          </div>
        </div>
      </section>
    </main>`;
}

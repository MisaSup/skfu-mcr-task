import type { Component } from "../../shared/lib/components/types.js";

const Navigation: Component = () => {
  return (
    <nav className="site-nav" aria-label="Основная навигация">
      <a className="site-nav__link" href="/" aria-current="page">
        Главная
      </a>
      <a className="site-nav__link" href="public/profile.html">
        Профиль
      </a>
    </nav>
  );
};

export default Navigation;

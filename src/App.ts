import type { Component } from "./shared/lib/components/types";
import IpViewer from "./widgets/IpViewer/IpViewer";

const App: Component = () => {
  return `
    <main class="app">
      <small style="text-align:center">СЕТЬ / 01</small>
      <h1 class="app__title">Мой IP</h1>
      <div style="text-align:center">Внешний адрес подключения</div>
      ${IpViewer()}
    </main>
  `;
};

export default App;

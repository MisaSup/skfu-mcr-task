import { App, initApp } from './App';

const root = document.querySelector('#app');
if (root) {
  root.innerHTML = App();
  initApp();
}

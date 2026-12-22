import type { Component } from "../shared/lib/components/types.js";
type Route = { time: string; km: string; note: string };
const routes = [
  { time: "09:00", km: "3 км", note: "Лёгкая пробежка с остановками" },
  { time: "09:30", km: "5 км", note: "Ровный темп по аллеям" },
  { time: "10:00", km: "10 км", note: "Два круга с подъёмами" },
];
const Card: Component<Route> = ({ km, time, note }) =>
  "<article><b>" +
  km +
  "</b><time>" +
  time +
  "</time><p>" +
  note +
  "</p></article>";
export const Home: Component = () =>
  '<section><small>СТАВРОПОЛЬ / БЕГОВОЙ КЛУБ</small><h1>В своём темпе</h1><p>Бегаем по субботам в парке Победы. Встречаемся у главного входа за десять минут до старта.</p><a class="button" href="form.html">Записаться на пробежку ↗</a></section><h2>Маршруты</h2>' +
  routes.map(Card).join("");

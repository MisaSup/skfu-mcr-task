import type { Component } from "./shared/lib/components/types";
import { IpViewer } from "./widgets/IpViewer/IpViewer";
export const App: Component = () =>
  "<main><small>СЕТЬ / IPIFY</small><h1>Мой IP</h1>" + IpViewer({}) + "</main>";

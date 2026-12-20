import { Component } from "./shared/lib/components/types";
import { IpViewer } from "./widgets/IpViewer/IpViewer";

export const App: Component = () => {
  return `${IpViewer()}`;
};

export default App;

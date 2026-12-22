import type { Component } from "../../shared/lib/components/types.js";

const MainContent: Component = ({ children }) => {
  return <main className="content">{children}</main>;
};

export default MainContent;

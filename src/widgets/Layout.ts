import type { Component } from "../shared/lib/components/types.js";
export const Layout: Component = ({ children = "" }) =>
  '<header><img width="42" src="pace.svg" alt="Темп"><nav><a href="index.html">Клуб</a><a href="form.html">Заявка</a><a href="profile.html">Профиль</a></nav></header><main>' +
  children +
  '</main><footer><img width="42" src="pace.svg" alt="Темп"><nav><a href="index.html">Клуб</a><a href="form.html">Заявка</a><a href="profile.html">Профиль</a></nav><a href="mailto:run@example.org">run@example.org</a></footer>';

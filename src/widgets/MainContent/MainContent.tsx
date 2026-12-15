import type { ReactNode } from "react";
export default function MainContent({ children }: { children: ReactNode }) {
  return <main className="content">{children}</main>;
}

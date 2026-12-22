import type { FC, PropsWithChildren } from "react";
export type Component<P = object> = FC<PropsWithChildren<P>>;

export type Component<P = {}> = (props: P) => string;

export type WithChildren<P = {}> = P & {
  children?: string;
};

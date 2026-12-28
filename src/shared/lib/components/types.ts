export type Component<P = Record<string, never>> = (props?: P) => string;

export type ComponentWithChildren<P = Record<string, never>> = (
  props?: P & { children?: string }
) => string;
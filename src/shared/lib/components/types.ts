export type Component<P = Record<string, never>> = (
  props?: P & { children?: string },
) => string;

export type ComponentProps<T = unknown> = T extends object
  ? T & { children?: string }
  : { children?: string };

export type Component<T = unknown> = (props?: ComponentProps<T>) => string;

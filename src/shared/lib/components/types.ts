export type Component<T = Record<string, never>> = (props: T & { children?: string 
}) => string;
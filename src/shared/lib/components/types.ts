export type Component<P = Record<string, unknown>> = (
    props: P & { children?: Array<Component<any>> }
) => string;

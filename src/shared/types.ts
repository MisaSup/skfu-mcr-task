export interface ComponentProps {
  children?: string;
}

export type Component<Props extends ComponentProps = ComponentProps> = (
  props?: Props,
) => string;

export interface ComponentProps {
  children?: string;
}
export type Component = (props?: ComponentProps) => string;
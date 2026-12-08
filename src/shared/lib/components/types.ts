/** Пропсы любого компонента: свои пропсы P + необязательный children (вложенный HTML). */
export type ComponentProps<P extends object = {}> = P & { children?: string };

/**
 * Компонент — функция, которая принимает пропсы и возвращает строку с HTML.
 * Если у компонента нет обязательных пропсов (P = {}), аргумент можно не передавать:
 * Spinner(), App(). Если обязательные пропсы есть — TypeScript потребует их передать.
 */
export type Component<P extends object = {}> = {} extends P
  ? (props?: ComponentProps<P>) => string
  : (props: ComponentProps<P>) => string;

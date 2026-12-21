import type { Component } from "../../lib/components/types";
import "./Spinner.css";

export interface SpinnerProps {
  label?: string;
}

export const Spinner: Component<SpinnerProps> = (props) => {
  const label = props?.label ?? "Загрузка...";

  return `
    <div class="spinner" role="status" aria-live="polite">
      <span class="spinner__circle" aria-hidden="true"></span>
      <span class="spinner__label">${label}</span>
    </div>
  `;
};
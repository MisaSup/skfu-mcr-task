import "./Spinner.css";
import type { Component } from "../../lib/components/types";

export interface SpinnerProps {
  text?: string;
}

export const Spinner: Component<SpinnerProps> = ({ text = "Загрузка..." } = {}) => {
  return `
    <div class="spinner" role="status" aria-live="polite">
      <span class="spinner__circle"></span>
      <span class="spinner__text">${text}</span>
    </div>
  `;
};
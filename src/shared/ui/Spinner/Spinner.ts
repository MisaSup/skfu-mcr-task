import "./Spinner.css";
import type { Component } from "../../lib/components/types";

export interface SpinnerProps {
  label?: string;
}

export const Spinner: Component<SpinnerProps> = ({ label = "Загрузка..." }) => {
  return `<span class="spinner" role="status" aria-label="${label}"></span>`;
};

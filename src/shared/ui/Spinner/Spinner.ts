import "./Spinner.css";

import type { Component } from "../../lib/components/types";

export type SpinnerProps = Record<string, never>;

export const Spinner: Component<SpinnerProps> = () =>
  '<div class="spinner"></div>';

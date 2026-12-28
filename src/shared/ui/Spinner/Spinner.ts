import "./Spinner.css";
import type { Component } from "../../lib/components/types";

export const Spinner: Component = () => {
  return `<div class="spinner" role="status" aria-label="Загрузка"></div>`;
};
import type { Component } from "../../shared/lib/components/types";
import "./IpViewer.css";

const IpViewer: Component = (): string => {
  return `
    <section class="ip-viewer" aria-label="Просмотр IP-адреса">
      <div
        class="ip-viewer__result"
        data-ip-result
        role="status"
        aria-live="polite"
      >
        IP ещё не загружен
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать мой IP
      </button>
    </section>
  `;
};

export default IpViewer;

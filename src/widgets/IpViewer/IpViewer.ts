import type { Component } from "../../shared/lib/components/types";

interface IpViewerProps {
  buttonText?: string;
}

const IpViewer: Component<IpViewerProps> = (props) => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result aria-live="polite">
        IP ещё не загружен
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        ${props?.buttonText ?? "Показать IP"}
      </button>
    </section>
  `;
};

export default IpViewer;

import "./IpViewer.css";

import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";

const BUTTON_ID = "show-ip-button";
const CONTENT_ID = "ip-viewer-content";

const showSpinner = () => {
  const content = document.getElementById(CONTENT_ID)!;

  content.innerHTML = Spinner({});

};

const showError = (message: string) => {
  const content = document.getElementById(CONTENT_ID)!;

  content.innerHTML = `<p class="ip-viewer-error">${message}</p>`;
};

const showIp = (ip: string) => {
  const content = document.getElementById(CONTENT_ID)!;

  content.innerHTML = `<p class="ip-viewer-result">Твой IP: <strong>${ip}</strong></p>`;
};

const onButtonClick = async () => {
  showSpinner();

  try {
    const { ip } = await getIpApi();

    showIp(ip);
  } catch (error) {
    showError(error instanceof Error ? error.message : "Неизвестная ошибка");
  }
};

export const IpViewer = (): string => `
  <section class="ip-viewer">
    <h1>Просмотр IP-адреса</h1>
    <button class="ip-viewer-button" id="${BUTTON_ID}">Показать мой IP</button>
    <div id="${CONTENT_ID}"></div>
  </section>
`;

export const initIpViewer = (): void => {
  document.getElementById(BUTTON_ID)?.addEventListener("click", onButtonClick);
};

// src/entities/ip/api/getIpApi.ts
async function getIpApi() {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) {
    throw new Error("\u043E\u0448\u0438\u0431\u043E\u0447\u043A\u0430 \u0441\u0435\u0442\u0438!");
  }
  const data = await response.json();
  return data.ip;
}

// src/shared/ui/Spinner/Spinner.ts
var Spinner = () => {
  return `
    <span class="spinner" role="status" aria-label="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430">
      <span class="spinner__circle"></span>
    </span>
  `;
};
var Spinner_default = Spinner;

// src/widgets/IpViewer/IpViewer.ts
var IpViewer = () => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>
        IP \u0435\u0449\u0451 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP
      </button>
    </section>
  `;
};
var initIpViewer = () => {
  const button = document.querySelector("[data-ip-show]");
  const result = document.querySelector("[data-ip-result]");
  if (!button || !result) return;
  button.addEventListener("click", async () => {
    result.innerHTML = Spinner_default();
    result.classList.add("ip-viewer__result--loading");
    try {
      const ip = await getIpApi();
      result.textContent = `\u0412\u0430\u0448 IP: ${ip}`;
      result.classList.remove("ip-viewer__result--loading");
      result.classList.add("ip-viewer__result--success");
    } catch (error) {
      result.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C IP. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.";
      result.classList.remove("ip-viewer__result--loading");
      result.classList.add("ip-viewer__result--error");
    }
  });
};
var IpViewer_default = IpViewer;

// src/App.ts
var App = () => {
  return `
    <main class="app">
      <h1 class="app__title">\u041C\u043E\u0439 IP</h1>
      ${IpViewer_default()}
    </main>
  `;
};
var App_default = App;

// src/index.ts
var render = () => {
  const appRoot = document.querySelector("#app");
  if (!appRoot) {
    return;
  }
  appRoot.innerHTML = App_default();
  initIpViewer();
};
window.onload = render;

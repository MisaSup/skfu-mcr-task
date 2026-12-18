// src/shared/ui/Spinner/Spinner.ts
function Spinner() {
  return `<div class="spinner" role="status" aria-label="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430"></div>`;
}

// src/entities/ip/api/getIpApi.ts
async function getIpApi() {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) {
    throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u043F\u0440\u043E\u0441\u0430: ${response.status}`);
  }
  const data = await response.json();
  return data.ip;
}

// src/widgets/IpViewer/IpViewer.ts
function IpViewer() {
  return `
    <div class="ip-viewer">
      <h1>\u041C\u043E\u0439 IP-\u0430\u0434\u0440\u0435\u0441</h1>
      <button class="ip-viewer__button" id="ip-button" type="button">
        \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP
      </button>
      <div class="ip-viewer__result" id="ip-result"></div>
    </div>
  `;
}
function initIpViewer() {
  const button = document.querySelector("#ip-button");
  const result = document.querySelector("#ip-result");
  if (!button || !result) return;
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__error");
    result.innerHTML = Spinner();
    try {
      const ip = await getIpApi();
      result.textContent = `\u0412\u0430\u0448 IP: ${ip}`;
    } catch {
      result.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C IP. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u043F\u043E\u0437\u0436\u0435.";
      result.classList.add("ip-viewer__error");
    } finally {
      button.disabled = false;
    }
  });
}

// src/App.ts
function App() {
  return `
    <main>
      ${IpViewer()}
    </main>
  `;
}
function initApp() {
  initIpViewer();
}

// src/index.ts
var root = document.querySelector("#app");
if (root) {
  root.innerHTML = App();
  initApp();
}

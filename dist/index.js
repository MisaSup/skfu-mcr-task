// src/shared/ui/Spinner/Spinner.ts
var Spinner = () => {
  return `<div class="spinner" role="status" aria-label="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430"></div>`;
};

// src/entities/ip/api/getIpApi.ts
async function getIpApi() {
  const response = await fetch("https://api.ipify.org?format=json");
  if (!response.ok) {
    throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430: ${response.status}`);
  }
  const data = await response.json();
  return data.ip;
}

// src/widgets/IpViewer/IpViewer.ts
var IpViewer = () => {
  return `
    <section class="ip-card">
      <h1 class="ip-title">\u0412\u0430\u0448 IP-\u0430\u0434\u0440\u0435\u0441</h1>
      <div class="ip-result" id="ip-result">\u041D\u0430\u0436\u043C\u0438\u0442\u0435 \u043A\u043D\u043E\u043F\u043A\u0443 \u043D\u0438\u0436\u0435</div>
      <button class="ip-btn" id="fetch-ip-btn" type="button">\u0423\u0437\u043D\u0430\u0442\u044C IP</button>
    </section>
  `;
};
function initIpViewer(root) {
  const button = root.querySelector("#fetch-ip-btn");
  const resultBox = root.querySelector("#ip-result");
  if (!button || !resultBox) return;
  button.addEventListener("click", async () => {
    button.disabled = true;
    resultBox.classList.remove("is-success", "is-error");
    resultBox.innerHTML = Spinner({});
    try {
      const ip = await getIpApi();
      resultBox.classList.add("is-success");
      resultBox.textContent = ip;
    } catch (error) {
      resultBox.classList.add("is-error");
      resultBox.textContent = error instanceof Error ? `\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C IP: ${error.message}` : "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0435 \u0434\u0430\u043D\u043D\u044B\u0445";
    } finally {
      button.disabled = false;
    }
  });
}

// src/App.ts
var App = () => {
  return `
    <main>
      ${IpViewer({})}
    </main>
  `;
};

// src/index.ts
var appRoot = document.querySelector("#app");
if (appRoot) {
  appRoot.innerHTML = App({});
  initIpViewer(appRoot);
}

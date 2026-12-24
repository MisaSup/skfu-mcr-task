// src/shared/ui/Spinner/Spinner.ts
var Spinner = ({ text = "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430..." } = {}) => {
  return `
    <div class="spinner" role="status" aria-live="polite">
      <span class="spinner__circle"></span>
      <span class="spinner__text">${text}</span>
    </div>
  `;
};

// src/entities/ip/api/getIpApi.ts
async function getIpApi() {
  try {
    const response = await fetch("https://api.ipify.org?format=json");
    if (!response.ok) {
      throw new Error(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C IP (\u043A\u043E\u0434 ${response.status})`);
    }
    const data = await response.json();
    if (!data.ip) {
      throw new Error("\u0421\u0435\u0440\u0432\u0435\u0440 \u043D\u0435 \u0432\u0435\u0440\u043D\u0443\u043B IP-\u0430\u0434\u0440\u0435\u0441");
    }
    return data.ip;
  } catch {
    try {
      const fallback = await fetch("https://ipwho.is/");
      if (!fallback.ok) {
        throw new Error("\u0421\u0435\u0440\u0432\u0438\u0441 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u044F IP \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u0435\u043D");
      }
      const data = await fallback.json();
      if (!data.ip) {
        throw new Error("\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0438\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441");
      }
      return data.ip;
    } catch {
      throw new Error(
        "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0438\u0442\u044C\u0441\u044F \u043A \u0441\u0435\u0440\u0432\u0438\u0441\u0443 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u0435\u043D\u0438\u044F IP. \u041E\u0442\u043A\u043B\u044E\u0447\u0438\u0442\u0435 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0449\u0438\u043A \u0438\u043B\u0438 \u043F\u0440\u043E\u0432\u0435\u0440\u044C\u0442\u0435 \u0441\u0435\u0442\u044C."
      );
    }
  }
}

// src/widgets/IpViewer/IpViewer.ts
var IpViewer = ({
  title = "\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 IP-\u0430\u0434\u0440\u0435\u0441\u0430"
} = {}) => {
  return `
    <section class="ip-viewer">
      <h1 class="ip-viewer__title">${title}</h1>
      <button type="button" class="ip-viewer__button" id="show-ip-btn">
        \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP
      </button>
      <div class="ip-viewer__result" id="ip-result"></div>
    </section>
  `;
};
function mountIpViewer(root2) {
  const button = root2.querySelector("#show-ip-btn");
  const result = root2.querySelector("#ip-result");
  if (!button || !result) return;
  button.addEventListener("click", async () => {
    button.disabled = true;
    button.classList.add("ip-viewer__button--loading");
    result.className = "ip-viewer__result ip-viewer__result--loading";
    result.innerHTML = Spinner({ text: "\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u043C IP..." });
    try {
      const ip = await getIpApi();
      result.className = "ip-viewer__result ip-viewer__result--success";
      result.textContent = `\u0412\u0430\u0448 IP: ${ip}`;
    } catch (error) {
      result.className = "ip-viewer__result ip-viewer__result--error";
      const message = error instanceof Error ? error.message : "\u041F\u0440\u043E\u0438\u0437\u043E\u0448\u043B\u0430 \u043E\u0448\u0438\u0431\u043A\u0430 \u043F\u0440\u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0438 IP";
      result.textContent = `\u041E\u0448\u0438\u0431\u043A\u0430: ${message}`;
    } finally {
      button.disabled = false;
      button.classList.remove("ip-viewer__button--loading");
    }
  });
}

// src/App.ts
var App = () => {
  return `
    <main class="app">
      ${IpViewer({ title: "\u0423\u0437\u043D\u0430\u0442\u044C \u0441\u0432\u043E\u0439 IP-\u0430\u0434\u0440\u0435\u0441" })}
    </main>
  `;
};
function mountApp(root2) {
  mountIpViewer(root2);
}

// src/index.ts
var root = document.querySelector("#app");
if (root) {
  root.innerHTML = App();
  mountApp(root);
}

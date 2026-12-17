var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res, err) => function __init() {
  if (err) throw err[0];
  try {
    return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
  } catch (e) {
    throw err = [e], e;
  }
};
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};

// src/shared/ui/Spinner/Spinner.css
var init_Spinner = __esm({
  "src/shared/ui/Spinner/Spinner.css"() {
  }
});

// src/shared/ui/Spinner/Spinner.ts
var Spinner;
var init_Spinner2 = __esm({
  "src/shared/ui/Spinner/Spinner.ts"() {
    "use strict";
    init_Spinner();
    Spinner = (props) => {
      const label = props?.label ?? "\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430...";
      return `
    <div class="spinner" role="status" aria-live="polite">
      <span class="spinner__circle" aria-hidden="true"></span>
      <span class="spinner__label">${label}</span>
    </div>
  `;
    };
  }
});

// src/entities/ip/api/getIpApi.ts
async function getIpApi() {
  const response = await fetch(IPIFY_URL);
  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }
  const data = await response.json();
  if (typeof data.ip !== "string" || data.ip.trim().length === 0) {
    throw new Error("Invalid IP response");
  }
  return data.ip;
}
var IPIFY_URL;
var init_getIpApi = __esm({
  "src/entities/ip/api/getIpApi.ts"() {
    "use strict";
    IPIFY_URL = "https://api.ipify.org?format=json";
  }
});

// src/widgets/IpViewer/IpViewer.css
var init_IpViewer = __esm({
  "src/widgets/IpViewer/IpViewer.css"() {
  }
});

// src/widgets/IpViewer/IpViewer.ts
function initIpViewer(root) {
  const button = root.querySelector('[data-role="fetch-ip"]');
  const result = root.querySelector('[data-role="ip-result"]');
  if (!button || !result) {
    return;
  }
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove(...STATE_CLASSES);
    result.classList.add("is-loading");
    result.innerHTML = Spinner({ label: "\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u043C IP-\u0430\u0434\u0440\u0435\u0441..." });
    try {
      const ip = await getIpApi();
      result.classList.remove(...STATE_CLASSES);
      result.classList.add("is-success");
      result.textContent = ip;
    } catch {
      result.classList.remove(...STATE_CLASSES);
      result.classList.add("is-error");
      result.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441. \u041F\u0440\u043E\u0432\u0435\u0440\u044C \u043F\u043E\u0434\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u0435 \u043A \u0438\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443 \u0438 \u043F\u043E\u043F\u0440\u043E\u0431\u0443\u0439 \u0441\u043D\u043E\u0432\u0430.";
    } finally {
      button.disabled = false;
    }
  });
}
var STATE_CLASSES, IpViewer;
var init_IpViewer2 = __esm({
  "src/widgets/IpViewer/IpViewer.ts"() {
    "use strict";
    init_Spinner2();
    init_getIpApi();
    init_IpViewer();
    STATE_CLASSES = ["is-loading", "is-success", "is-error"];
    IpViewer = (props) => {
      const title = props?.title ?? "\u041C\u043E\u0439 IP-\u0430\u0434\u0440\u0435\u0441";
      const subtitle = props?.subtitle ?? "\u041D\u0430\u0436\u043C\u0438 \u043D\u0430 \u043A\u043D\u043E\u043F\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0430\u0441\u0438\u043D\u0445\u0440\u043E\u043D\u043D\u043E \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C \u0441\u0432\u043E\u0439 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 IP \u0447\u0435\u0440\u0435\u0437 ipify.";
      const buttonText = props?.buttonText ?? "\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP";
      return `
    <section class="ip-viewer">
      <div>
        <h1 class="ip-viewer__title">${title}</h1>
        <p class="ip-viewer__subtitle">${subtitle}</p>
      </div>
      <button type="button" class="ip-viewer__button" data-role="fetch-ip">
        ${buttonText}
      </button>
      <div class="ip-viewer__result" data-role="ip-result">
        \u0417\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u0442\u0432\u043E\u0439 IP-\u0430\u0434\u0440\u0435\u0441
      </div>
    </section>
  `;
    };
  }
});

// src/App.ts
var App;
var init_App = __esm({
  "src/App.ts"() {
    "use strict";
    init_IpViewer2();
    App = () => {
      return `
    <main class="app-container">
      ${IpViewer()}
    </main>
  `;
    };
  }
});

// src/index.ts
var require_index = __commonJS({
  "src/index.ts"() {
    init_App();
    init_IpViewer2();
    var appRoot = document.querySelector("#app");
    if (appRoot) {
      appRoot.innerHTML = App();
      initIpViewer(appRoot);
    }
  }
});
export default require_index();

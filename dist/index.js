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

// public/styles.css
var init_styles = __esm({
  "public/styles.css"() {
  }
});

// src/widgets/IpViewer/IpViewer.ts
var IpViewer;
var init_IpViewer = __esm({
  "src/widgets/IpViewer/IpViewer.ts"() {
    "use strict";
    IpViewer = () => {
      return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>IP \u0435\u0449\u0451 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D</div>
      <button class="ip-viewer__button" type="button" data-ip-show>\u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP</button>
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
    init_IpViewer();
    App = () => {
      return `
    <main class="app">
      <h1>\u041C\u043E\u0439 IP</h1>
      ${IpViewer()}
    </main>
  `;
    };
  }
});

// src/entities/ip/api/getIpApi.ts
var getIpApi;
var init_getIpApi = __esm({
  "src/entities/ip/api/getIpApi.ts"() {
    "use strict";
    getIpApi = async () => {
      const response = await fetch("https://api.ipify.org?format=json");
      const data = await response.json();
      return data.ip;
    };
  }
});

// src/shared/ui/Spinner/Spinner.ts
var Spinner;
var init_Spinner = __esm({
  "src/shared/ui/Spinner/Spinner.ts"() {
    "use strict";
    Spinner = () => {
      return `<span class="spinner"><span class="spinner__circle"></span></span>`;
    };
  }
});

// src/index.ts
var require_index = __commonJS({
  "src/index.ts"() {
    init_styles();
    init_App();
    init_getIpApi();
    init_Spinner();
    var setup = () => {
      const root = document.querySelector("#app");
      if (!root) return;
      root.innerHTML = App();
      const button = root.querySelector("[data-ip-show]");
      const result = root.querySelector("[data-ip-result]");
      if (!button || !result) return;
      button.addEventListener("click", async () => {
        result.innerHTML = Spinner();
        try {
          const ip = await getIpApi();
          result.textContent = `\u0412\u0430\u0448 IP: ${ip}`;
        } catch (e) {
          result.textContent = "\u041E\u0448\u0438\u0431\u043A\u0430 \u0437\u0430\u0433\u0440\u0443\u0437\u043A\u0438";
        }
      });
    };
    window.onload = setup;
  }
});
export default require_index();

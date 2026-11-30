// src/App.ts
var LAT = 45.04;
var LON = 41.97;
var CITY_NAME = "\u0421\u0442\u0430\u0432\u0440\u043E\u043F\u043E\u043B\u044C";
var WEATHER_CODES = {
  0: "\u042F\u0441\u043D\u043E",
  1: "\u0412 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u043C \u044F\u0441\u043D\u043E",
  2: "\u041F\u0435\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u043E\u0431\u043B\u0430\u0447\u043D\u043E\u0441\u0442\u044C",
  3: "\u041F\u0430\u0441\u043C\u0443\u0440\u043D\u043E",
  45: "\u0422\u0443\u043C\u0430\u043D",
  48: "\u0418\u0437\u043C\u043E\u0440\u043E\u0437\u044C",
  51: "\u0421\u043B\u0430\u0431\u0430\u044F \u043C\u043E\u0440\u043E\u0441\u044C",
  53: "\u041C\u043E\u0440\u043E\u0441\u044C",
  55: "\u0421\u0438\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0440\u043E\u0441\u044C",
  56: "\u0421\u043B\u0430\u0431\u0430\u044F \u043B\u0435\u0434\u044F\u043D\u0430\u044F \u043C\u043E\u0440\u043E\u0441\u044C",
  57: "\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u043C\u043E\u0440\u043E\u0441\u044C",
  61: "\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0434\u043E\u0436\u0434\u044C",
  63: "\u0414\u043E\u0436\u0434\u044C",
  65: "\u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0434\u043E\u0436\u0434\u044C",
  66: "\u0421\u043B\u0430\u0431\u044B\u0439 \u043B\u0435\u0434\u044F\u043D\u043E\u0439 \u0434\u043E\u0436\u0434\u044C",
  67: "\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0434\u043E\u0436\u0434\u044C",
  71: "\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u043D\u0435\u0433",
  73: "\u0421\u043D\u0435\u0433",
  75: "\u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0441\u043D\u0435\u0433",
  77: "\u0421\u043D\u0435\u0436\u043D\u044B\u0435 \u0437\u0451\u0440\u043D\u0430",
  80: "\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u0438\u0435 \u043B\u0438\u0432\u043D\u0438",
  81: "\u041B\u0438\u0432\u043D\u0438",
  82: "\u0421\u0438\u043B\u044C\u043D\u044B\u0435 \u043B\u0438\u0432\u043D\u0438",
  85: "\u041D\u0435\u0431\u043E\u043B\u044C\u0448\u043E\u0439 \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434",
  86: "\u0421\u0438\u043B\u044C\u043D\u044B\u0439 \u0441\u043D\u0435\u0433\u043E\u043F\u0430\u0434",
  95: "\u0413\u0440\u043E\u0437\u0430",
  96: "\u0413\u0440\u043E\u0437\u0430 \u0441 \u0433\u0440\u0430\u0434\u043E\u043C",
  99: "\u0413\u0440\u043E\u0437\u0430 \u0441 \u0441\u0438\u043B\u044C\u043D\u044B\u043C \u0433\u0440\u0430\u0434\u043E\u043C"
};
async function fetchWeather() {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,wind_speed_10m,relative_humidity_2m,weather_code`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`\u041E\u0448\u0438\u0431\u043A\u0430 API: ${res.status}`);
  const data = await res.json();
  return {
    temperature: Math.round(data.current.temperature_2m),
    temperatureUnit: data.current_units.temperature_2m,
    windSpeed: Math.round(data.current.wind_speed_10m),
    windUnit: data.current_units.wind_speed_10m,
    humidity: data.current.relative_humidity_2m,
    humidityUnit: data.current_units.relative_humidity_2m,
    condition: WEATHER_CODES[data.current.weather_code] ?? "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E",
    city: CITY_NAME
  };
}
async function App() {
  try {
    const weather = await fetchWeather();
    return `
      <div class="weather-card">
        <div class="city">${weather.city}</div>
        <div class="temp">${weather.temperature}<span>${weather.temperatureUnit}</span></div>
        <div class="condition">${weather.condition}</div>
        <div class="details">
          <div>
            <div class="detail-label">\u0412\u0435\u0442\u0435\u0440</div>
            <div class="detail-value">${weather.windSpeed} ${weather.windUnit}</div>
          </div>
          <div>
            <div class="detail-label">\u0412\u043B\u0430\u0436\u043D\u043E\u0441\u0442\u044C</div>
            <div class="detail-value">${weather.humidity}${weather.humidityUnit}</div>
          </div>
        </div>
        <div style="font-size: 0.7rem; margin-top: 24px; opacity: 0.5;">Weather data by Open-Meteo.com</div>
      </div>
    `;
  } catch (err) {
    const message = err instanceof Error ? err.message : "\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u0430\u044F \u043E\u0448\u0438\u0431\u043A\u0430";
    return `<div class="error">\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u0437\u0430\u0433\u0440\u0443\u0437\u0438\u0442\u044C \u043F\u043E\u0433\u043E\u0434\u0443: ${message}</div>`;
  }
}

// src/index.ts
var root = document.getElementById("app");
if (root) {
  root.innerHTML = '<div class="loading">\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430 \u043F\u043E\u0433\u043E\u0434\u044B\u2026</div>';
  App().then((html) => {
    root.innerHTML = html;
  });
}

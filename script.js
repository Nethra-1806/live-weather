const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast";

const form = document.getElementById("search");
const input = document.getElementById("city");
const button = document.getElementById("btn");
const statusEl = document.getElementById("status");
const currentEl = document.getElementById("current");
const forecastEl = document.getElementById("forecast");

// WMO weather codes -> [icon, description]
function describe(code) {
  if (code === 0) return ["☀️", "Clear sky"];
  if (code <= 2) return ["⛅", "Partly cloudy"];
  if (code === 3) return ["☁️", "Overcast"];
  if (code <= 48) return ["🌫️", "Fog"];
  if (code <= 67) return ["🌧️", "Rain or drizzle"];
  if (code <= 77) return ["❄️", "Snow"];
  if (code <= 82) return ["🌦️", "Rain showers"];
  if (code <= 86) return ["🌨️", "Snow showers"];
  return ["⛈️", "Thunderstorm"];
}

function validate(city) {
  if (!city) return "Enter a city name.";
  if (city.length < 2) return "Enter at least 2 characters.";
  if (!/^[\p{L}\p{M} .'-]+$/u.test(city)) return "Use letters, spaces, dots, hyphens or apostrophes only.";
  return "";
}

function showStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.className = isError ? "error" : "";
}

function create(tag, text, className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  return el;
}

async function getJSON(url, params) {
  const response = await fetch(`${url}?${new URLSearchParams(params)}`);
  if (!response.ok) throw new Error(`The weather service returned error ${response.status}. Try again.`);
  return response.json();
}

async function getWeather(city) {
  const geo = await getJSON(GEO_URL, { name: city, count: 1 });
  if (!geo.results) throw new Error(`No city found for "${city}". Check the spelling.`);
  const place = geo.results[0];
  const data = await getJSON(WEATHER_URL, {
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,weather_code,relative_humidity_2m,wind_speed_10m",
    daily: "weather_code,temperature_2m_max,temperature_2m_min",
    timezone: "auto",
    forecast_days: 6 // today + next 5 days
  });
  return { place, data };
}

function render({ place, data }) {
  const now = data.current;
  const [icon, text] = describe(now.weather_code);
  currentEl.replaceChildren(
    create("h2", [place.name, place.country].filter(Boolean).join(", ")),
    create("div", icon, "icon"),
    create("div", `${Math.round(now.temperature_2m)}°C`, "temp"),
    create("p", text),
    create("p", `Humidity ${now.relative_humidity_2m}%, wind ${now.wind_speed_10m} km/h`)
  );
  currentEl.hidden = false;

  const d = data.daily;
  const rows = d.time.slice(1).map((date, index) => {
    const i = index + 1;
    const [dayIcon, dayText] = describe(d.weather_code[i]);
    const day = new Date(`${date}T00:00`).toLocaleDateString("en-IN",
      { weekday: "short", day: "numeric", month: "short" });
    const iconEl = create("span", dayIcon);
    iconEl.title = dayText;
    const li = document.createElement("li");
    li.append(create("span", day), iconEl,
      create("span", `${Math.round(d.temperature_2m_max[i])}° / ${Math.round(d.temperature_2m_min[i])}°`));
    return li;
  });
  forecastEl.replaceChildren(...rows);
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled) return;

  const city = input.value.trim();
  const problem = validate(city);
  input.setAttribute("aria-invalid", Boolean(problem));
  currentEl.hidden = true;
  forecastEl.replaceChildren();
  if (problem) return showStatus(problem, true);

  button.disabled = true;
  showStatus("Loading weather…");
  try {
    render(await getWeather(city));
    showStatus("");
  } catch (error) {
    // fetch throws TypeError when the network is unreachable
    showStatus(error instanceof TypeError
      ? "Could not connect. Check your internet and try again."
      : error.message, true);
  } finally {
    button.disabled = false;
  }
});

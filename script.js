"use strict";

const form = document.querySelector("#searchForm");
const wLocation = document.querySelector("#weatherLocation");
const currentWeather = document.querySelector("#currentWeather");
const weekWeather = document.querySelector("#weekWeather");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showWeather(wLocation.value.trim());
});

async function searchLocation(location) {
  const name = `${encodeURIComponent(location)}`;
  const url = new URL(
    `https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=1&language=nl`,
  );
  const geoLocation = await getJson(url);
  if (!geoLocation.results) {
    const error = new Error(`${location} is not Available`);
    throw error;
  }

  return geoLocation.results[0];
}

async function getJson(url) {
  const response = await fetch(url);
  checkStatus(response);
  return response.json();
}

async function getWeather({ latitude, longitude }) {
  const url = new URL(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`,
  );
  return getJson(url);
}

function makeDayCard({ date, code, min, max }) {
  const card = document.createElement("article");
  const dayName = new Date(date).toLocaleDateString("en-GB", {
    weekday: "short",
  });
  const dayElement = document.createElement("h3");
  const iconElement = document.createElement("div");
  const tempElement = document.createElement("div");
  const descriptionElement = document.createElement("div");
  iconElement.classList.add("icon");
  dayElement.textContent = dayName;
  iconElement.textContent = describe(code).icon;
  tempElement.textContent = Math.round(min) + "°C / " + Math.round(max) + "°C";
  descriptionElement.textContent = describe(code).text;
  card.append(dayElement, iconElement, tempElement, descriptionElement);

  return card;
}

function makeCurrentLocation(location, current) {
  const card = document.createElement("article");
  const tempDiv = document.createElement("div");
  const windDiv = document.createElement("div");
  const descriptionDiv = document.createElement("div");
  const iconDiv = document.createElement("div");
  const placeH3 = document.createElement("h3");
  placeH3.textContent = `${location.name}, ${location.country}`;
  tempDiv.textContent = Math.round(current.temperature_2m) + " °C";
  tempDiv.classList.add("temperature");
  iconDiv.classList.add("icon");
  windDiv.textContent = "Wind: " + Math.round(current.wind_speed_10m) + " km/h";
  descriptionDiv.textContent = describe(current.weather_code).text;
  iconDiv.textContent = describe(current.weather_code).icon;
  card.append(placeH3, tempDiv, windDiv, descriptionDiv, iconDiv);
  return card;
}

function makeDays(daily) {
  return daily.time.map((date, i) => ({
    date,
    code: daily.weather_code[i],
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
  }));
}

function checkStatus(response) {
  if (!response.ok) {
    const error = new Error(`Status ${response.status}`);
    error.status = response.status;
    throw error;
  }
}

function errorText(error) {
  if (error instanceof TypeError)
    return "Cannot reach server. Check your internet connection.";
  if (error.status === 429) return "Too many requests. Try again later.";
  if (error.status) return `The server returned an error (${error.status}).`;
  return error.message;
}

const wmo = {
  0: { text: "Clear sky", icon: "\u2600\uFE0F" },
  1: { text: "Mainly clear", icon: "\u26C5\uFE0F" },
  2: { text: "Partly cloudy", icon: "\u{1F325}\uFE0F" },
  3: { text: "Overcast", icon: "\u{2601}\uFE0F" },
  45: { text: "Fog", icon: "\u{1F32B}\uFE0F" },
  48: { text: "Depositing rime fog", icon: "\u{1F32B}\uFE0F" },
  51: { text: "Light drizzle", icon: "\u{1F326}\uFE0F" },
  53: { text: "Moderate drizzle", icon: "\u{1F326}\uFE0F" },
  55: { text: "Dense drizzle", icon: "\u{1F327}\uFE0F" },
  56: { text: "Light freezing drizzle", icon: "\u{1F328}\uFE0F" },
  57: { text: "Dense freezing drizzle", icon: "\u{1F328}\uFE0F" },
  61: { text: "Slight rain", icon: "\u{1F326}\uFE0F" },
  63: { text: "Moderate rain", icon: "\u{1F326}\uFE0F" },
  65: { text: "Heavy rain", icon: "\u{1F327}\uFE0F" },
  66: { text: "Light freezing rain", icon: "\u{1F328}\uFE0F" },
  67: { text: "Heavy freezing rain", icon: "\u{1F328}\uFE0F" },
  71: { text: "Slight snowfall", icon: "\u{1F328}\uFE0F" },
  73: { text: "Moderate snowfall", icon: "\u{1F328}\uFE0F" },
  75: { text: "Heavy snowfall", icon: "\u{1F328}\uFE0F" },
  77: { text: "Snow grains", icon: "\u{1F328}\uFE0F" },
  80: { text: "Slight rain showers", icon: "\u{1F326}\uFE0F" },
  81: { text: "Moderate rain showers", icon: "\u{1F326}\uFE0F" },
  82: { text: "Violent rain showers", icon: "\u{1F327}\uFE0F" },
  85: { text: "Slight snow showers", icon: "\u{1F328}\uFE0F" },
  86: { text: "Heavy snow showers", icon: "\u{1F328}\uFE0F" },
  95: { text: "Thunderstorm", icon: "\u{1F329}\uFE0F" },
  96: { text: "Thunderstorm with slight hail", icon: "\u{1F329}\uFE0F" },
  97: { text: "Heavy thunderstorm", icon: "\u{1F329}\uFE0F" },
  99: { text: "Thunderstorm with heavy hail", icon: "\u{1F329}" },
};

async function showWeather(place) {
  currentWeather.textContent = "Loading...";
  weekWeather.textContent = "";
  try {
    const location = await searchLocation(place);
    const weather = await getWeather(location);
    currentWeather.replaceChildren(
      makeCurrentLocation(location, weather.current),
    );
    weekWeather.replaceChildren(...makeDays(weather.daily).map(makeDayCard));
    localStorage.setItem("lastPlace", location.name);
  } catch (error) {
    console.error(error);
    currentWeather.textContent = errorText(error);
    weekWeather.textContent = "";
  }
}

function describe(code) {
  return wmo[code] ?? { text: "Unknown", icon: "❓" };
}
const lastPlace = localStorage.getItem("lastPlace");
if (lastPlace) {
  wLocation.value = lastPlace;
  showWeather(lastPlace);
}

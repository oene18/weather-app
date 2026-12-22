import { describe } from "./weather-codes";
import type { GeoLocation, WeatherResponse } from "./api";

type DayForecast = {
  date: string;
  code: number;
  min: number;
  max: number;
};

export function makeCurrentLocation(
  location: GeoLocation,
  current: WeatherResponse["current"],
) {
  const card = document.createElement("article");
  const tempDiv = document.createElement("div");
  const windDiv = document.createElement("div");
  const descriptionDiv = document.createElement("div");
  const iconDiv = document.createElement("div");
  const placeH3 = document.createElement("h3");
  placeH3.textContent = location.country
    ? `${location.name}, ${location.country}`
    : location.name;
  tempDiv.textContent = Math.round(current.temperature_2m) + " °C";
  tempDiv.classList.add("temperature");
  iconDiv.classList.add("icon");
  windDiv.textContent = "Wind: " + Math.round(current.wind_speed_10m) + " km/h";
  descriptionDiv.textContent = describe(current.weather_code).text;
  iconDiv.textContent = describe(current.weather_code).icon;
  card.append(placeH3, tempDiv, windDiv, descriptionDiv, iconDiv);
  return card;
}

export function makeDayCard({ date, code, min, max }: DayForecast) {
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

export function makeDays(daily: WeatherResponse["daily"]): DayForecast[] {
  return daily.time.map((date, i) => ({
    date,
    code: daily.weather_code[i],
    max: daily.temperature_2m_max[i],
    min: daily.temperature_2m_min[i],
  }));
}

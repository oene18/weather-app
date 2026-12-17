import { searchLocation, getWeather } from "./api.js";
import { makeCurrentLocation, makeDayCard, makeDays } from "./cards.js";
const form = document.querySelector("#searchForm");
const wLocation = document.querySelector("#weatherLocation");
const currentWeather = document.querySelector("#currentWeather");
const weekWeather = document.querySelector("#weekWeather");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showWeather(wLocation.value.trim());
});

function errorText(error) {
  if (error instanceof TypeError)
    return "Cannot reach server. Check your internet connection.";
  if (error.status === 429) return "Too many requests. Try again later.";
  if (error.status) return `The server returned an error (${error.status}).`;
  return error.message;
}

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

const lastPlace = localStorage.getItem("lastPlace");
if (lastPlace) {
  wLocation.value = lastPlace;
  showWeather(lastPlace);
}

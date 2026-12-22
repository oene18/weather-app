import { searchLocation, getWeather, HttpError } from "./api";
import { makeCurrentLocation, makeDayCard, makeDays } from "./cards";

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Element ${selector} not found`);
  return element;
}

const form = getElement<HTMLFormElement>("#searchForm");
const wLocation = getElement<HTMLInputElement>("#weatherLocation");
const currentWeather = getElement<HTMLElement>("#currentWeather");
const weekWeather = getElement<HTMLElement>("#weekWeather");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  showWeather(wLocation.value.trim());
});

function errorText(error: unknown): string {
  if (error instanceof TypeError)
    return "Cannot reach server. Check your internet connection.";
  if (error instanceof HttpError) {
    if (error.status === 429) return "Too many requests. Try again later.";
    return `The server returned an error (${error.status}).`;
  }
  if (error instanceof Error) return error.message;
  return "Something went wrong.";
}

async function showWeather(place: string) {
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
async function getJson(url) {
  const response = await fetch(url);
  checkStatus(response);
  return response.json();
}

function checkStatus(response) {
  if (!response.ok) {
    const error = new Error(`Status ${response.status}`);
    error.status = response.status;
    throw error;
  }
}

export async function getWeather({ latitude, longitude }) {
  const url = new URL(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`,
  );
  return getJson(url);
}

export async function searchLocation(location) {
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

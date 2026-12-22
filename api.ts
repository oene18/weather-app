export type GeoLocation = {
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
};

type GeoResponse = {
  results?: GeoLocation[];
};

export type WeatherResponse = {
  current: {
    temperature_2m: number;
    wind_speed_10m: number;
    weather_code: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

export class HttpError extends Error {
  constructor(public status: number) {
    super(`Status ${status}`);
  }
}

async function getJson<T>(url: URL): Promise<T> {
  const response = await fetch(url);
  checkStatus(response);
  return response.json();
}

function checkStatus(response: Response) {
  if (!response.ok) {
    throw new HttpError(response.status);
  }
}

export async function getWeather({ latitude, longitude }: GeoLocation): Promise<WeatherResponse> {
  const url = new URL(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`,
  );
  return getJson<WeatherResponse>(url);
}

export async function searchLocation(location: string): Promise<GeoLocation> {
  const name = `${encodeURIComponent(location)}`;
  const url = new URL(
    `https://geocoding-api.open-meteo.com/v1/search?name=${name}&count=1&language=nl`,
  );
  const geoLocation = await getJson<GeoResponse>(url);
  if (!geoLocation.results) {
    const error = new Error(`${location} is not Available`);
    throw error;
  }

  return geoLocation.results[0];
}
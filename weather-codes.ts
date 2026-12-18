export type WeatherInfo = { text: string; icon: string};

const wmo: Record<number, WeatherInfo> = {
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

export function describe(code: number): WeatherInfo {
  return wmo[code] ?? { text: "Unknown", icon: "❓" };
}

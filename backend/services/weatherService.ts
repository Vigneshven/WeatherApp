import {
  ForecastResponse,
  GeocodingResponse,
  TodayWeatherResponse,
} from "./types/type.js";

export async function getCurrentWeather(city: string) {
  try {
    const geoCodingUrl = new URL(
      "https://geocoding-api.open-meteo.com/v1/search",
    );

    geoCodingUrl.search = new URLSearchParams({
      name: city,
      count: "1",
      language: "en",
      format: "json",
    }).toString();

    const geoCodingResponse = await fetch(geoCodingUrl, {
      signal: AbortSignal.timeout(10000),
    });

    if (!geoCodingResponse.ok) {
      throw new Error("Unable to find the city");
    }

    const locationData: GeocodingResponse = await geoCodingResponse.json();

    const location = locationData.results?.[0];

    if (!location) {
      throw new Error("No location found for the given city");
    }

    const foreCastUrl = new URL("https://api.open-meteo.com/v1/forecast");

    foreCastUrl.search = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current: ["is_day", "weather_code", "temperature"].join(","),
      timezone: "auto",
    }).toString();

    const forecastResponse = await fetch(foreCastUrl, {
      signal: AbortSignal.timeout(10000),
    });

    if (!forecastResponse.ok) {
      throw new Error("Unable to retrieve current weather.");
    }

    const weatherData: ForecastResponse = await forecastResponse.json();

    const current = weatherData.current;

    return {
      location: {
        city: location.name,
        state: location.admin1,
        country: location.country,
      },
      weather: {
        is_day: current.is_day,
        weather_code: current.weather_code,
        time: current.time,
        temperature: current.temperature,
      },
    };
  } catch (error) {
    console.log("Error fetching weather data:", error);
    throw new Error("Unable to retrieve current weather.");
  }
}

export async function getTodayWeather(city: string) {
  try {
    const geoCodingUrl = new URL(
      "https://geocoding-api.open-meteo.com/v1/search",
    );

    geoCodingUrl.search = new URLSearchParams({
      name: city,
      count: "1",
      language: "en",
      format: "json",
    }).toString();

    const geoCodingResponse = await fetch(geoCodingUrl, {
      signal: AbortSignal.timeout(10000),
    });

    if (!geoCodingResponse.ok) {
      throw new Error("Unable to find the city");
    }

    const locationData: GeocodingResponse = await geoCodingResponse.json();

    const location = locationData.results?.[0];

    if (!location) {
      throw new Error("No location found for the given city");
    }

    const foreCastUrl = new URL("https://api.open-meteo.com/v1/forecast");

    foreCastUrl.search = new URLSearchParams({
      latitude: String(location.latitude),
      longitude: String(location.longitude),
      current: "is_day",
      daily: ["weather_code", "temperature_2m_max", "temperature_2m_min"].join(
        ",",
      ),
      forecast_days: "1",
      timezone: "auto",
    }).toString();

    const forecastResponse = await fetch(foreCastUrl, {
      signal: AbortSignal.timeout(10000),
    });

    console.log("Forecast API response status:", forecastResponse.status);

    if (!forecastResponse.ok) {
      throw new Error("Unable to retrieve current weather.");
    }

    const weatherData: TodayWeatherResponse = await forecastResponse.json();

    const todayWeather = weatherData.daily;

    return {
      location: {
        city: location.name,
        state: location.admin1,
        country: location.country,
      },
      weather: {
        is_day: weatherData.current.is_day,
        time: todayWeather.time[0],
        weather_code: todayWeather.weather_code[0],
        temperature_max: todayWeather.temperature_2m_max[0],
        temperature_min: todayWeather.temperature_2m_min[0],
      },
    };
  } catch (error) {
    console.error("today's weather error:", error);
    throw error;
  }
}

type GeocodingResult = {
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
};

export type GeocodingResponse = {
  results?: GeocodingResult[];
};

// current weather response type
export type ForecastResponse = {
  current: {
    time: string;
    is_day: number;
    weather_code: number;
    temperature: number;
  };
};

//today weather response type
export type TodayWeatherResponse = {
  current: {
    is_day: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

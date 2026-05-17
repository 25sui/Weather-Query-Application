export interface Weather {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  condition: string;
  description: string;
  icon: string;
  aqi?: number;
  aqiLevel?: string;
  uvIndex?: number;
  uvLevel?: string;
  sunrise: number;
  sunset: number;
  visibility?: number;
  pressure?: number;
  tempMin?: number;
  tempMax?: number;
  dewPoint?: number;
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  icon: string;
  precipitation?: number;
}

export interface DailyForecast {
  date: string;
  dayName: string;
  tempMin: number;
  tempMax: number;
  condition: string;
  icon: string;
  precipitation?: number;
}

export interface City {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
}

export interface WeatherError {
  code: string;
  message: string;
}

export type TemperatureUnit = 'celsius' | 'fahrenheit';

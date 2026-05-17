const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.openweathermap.org/data/2.5';

export const config = {
  apiKey: API_KEY,
  baseUrl: BASE_URL,
  units: 'metric',
  language: 'zh_cn'
};

export const getWeatherIconUrl = (iconCode: string): string => {
  return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
};

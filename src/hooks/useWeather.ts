import { useState, useCallback } from 'react';
import { weatherAPI } from '../api';
import type { Weather, HourlyForecast, DailyForecast, WeatherError } from '../types';
import { handleWeatherError } from '../utils/error';

interface UseWeatherReturn {
  weather: Weather | null;
  hourlyForecast: HourlyForecast[];
  dailyForecast: DailyForecast[];
  loading: boolean;
  error: WeatherError | null;
  fetchWeather: (city: string) => Promise<void>;
  fetchWeatherByCoords: (lat: number, lon: number) => Promise<void>;
  clearError: () => void;
}

export const useWeather = (): UseWeatherReturn => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<HourlyForecast[]>([]);
  const [dailyForecast, setDailyForecast] = useState<DailyForecast[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<WeatherError | null>(null);

  const fetchWeather = useCallback(async (city: string) => {
    if (!city.trim()) {
      setError({ code: 'EMPTY_INPUT', message: '请输入城市名称' });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherAPI.getCurrentWeather(city),
        weatherAPI.getForecast(city),
      ]);

      setWeather(weatherData);
      setHourlyForecast(forecastData.hourly);
      setDailyForecast(forecastData.daily);
    } catch (err) {
      const weatherError = handleWeatherError(err);
      setError(weatherError);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setLoading(true);
    setError(null);

    try {
      const [weatherData, forecastData] = await Promise.all([
        weatherAPI.getWeatherByCoords(lat, lon),
        weatherAPI.getForecastByCoords(lat, lon),
      ]);

      setWeather(weatherData);
      setHourlyForecast(forecastData.hourly);
      setDailyForecast(forecastData.daily);
    } catch (err) {
      const weatherError = handleWeatherError(err);
      setError(weatherError);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    weather,
    hourlyForecast,
    dailyForecast,
    loading,
    error,
    fetchWeather,
    fetchWeatherByCoords,
    clearError,
  };
};

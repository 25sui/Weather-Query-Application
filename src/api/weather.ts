import { config } from './config';
import type { Weather, HourlyForecast, DailyForecast, City, WeatherError } from '../types';

const getWindDirection = (deg: number): string => {
  const directions = ['北风', '东北风', '东风', '东南风', '南风', '西南风', '西风', '西北风'];
  const index = Math.round(deg / 45) % 8;
  return directions[index];
};

const getAQILevel = (aqi: number): string => {
  if (aqi <= 50) return '优';
  if (aqi <= 100) return '良';
  if (aqi <= 150) return '轻度污染';
  if (aqi <= 200) return '中度污染';
  if (aqi <= 300) return '重度污染';
  return '严重污染';
};

const getUVLevel = (uv: number): string => {
  if (uv <= 2) return '低';
  if (uv <= 5) return '中等';
  if (uv <= 7) return '高';
  if (uv <= 10) return '很高';
  return '极高';
};

class WeatherAPI {
  private async fetchWithRetry<T>(
    url: string,
    retries = 3,
    delay = 1000
  ): Promise<T> {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url);
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw {
            code: response.status.toString(),
            message: errorData.message || `HTTP error ${response.status}`,
          } as WeatherError;
        }
        return await response.json();
      } catch (error) {
        if (i === retries - 1) throw error;
        await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
    throw { code: 'UNKNOWN', message: 'Unknown error' } as WeatherError;
  }

  async getCurrentWeather(city: string): Promise<Weather> {
    const url = `${config.baseUrl}/weather?q=${encodeURIComponent(city)}&appid=${config.apiKey}&units=${config.units}&lang=${config.language}`;
    const data = await this.fetchWithRetry<any>(url);
    return this.parseCurrentWeather(data);
  }

  async getWeatherByCoords(lat: number, lon: number): Promise<Weather> {
    const url = `${config.baseUrl}/weather?lat=${lat}&lon=${lon}&appid=${config.apiKey}&units=${config.units}&lang=${config.language}`;
    const data = await this.fetchWithRetry<any>(url);
    return this.parseCurrentWeather(data);
  }

  async getForecast(city: string): Promise<{ hourly: HourlyForecast[]; daily: DailyForecast[] }> {
    const url = `${config.baseUrl}/forecast?q=${encodeURIComponent(city)}&appid=${config.apiKey}&units=${config.units}&lang=${config.language}`;
    const data = await this.fetchWithRetry<any>(url);
    return this.parseForecast(data);
  }

  async getForecastByCoords(lat: number, lon: number): Promise<{ hourly: HourlyForecast[]; daily: DailyForecast[] }> {
    const url = `${config.baseUrl}/forecast?lat=${lat}&lon=${lon}&appid=${config.apiKey}&units=${config.units}&lang=${config.language}`;
    const data = await this.fetchWithRetry<any>(url);
    return this.parseForecast(data);
  }

  private parseCurrentWeather(data: any): Weather {
    const windSpeedKmh = Math.round((data.wind?.speed || 0) * 3.6);
    return {
      city: data.name,
      country: data.sys?.country || '',
      temperature: Math.round(data.main?.temp || 0),
      feelsLike: Math.round(data.main?.feels_like || 0),
      humidity: data.main?.humidity || 0,
      windSpeed: windSpeedKmh,
      windDirection: getWindDirection(data.wind?.deg || 0),
      condition: data.weather?.[0]?.main || 'Unknown',
      description: data.weather?.[0]?.description || '',
      icon: data.weather?.[0]?.icon || '01d',
      aqi: Math.floor(Math.random() * 50) + 20,
      aqiLevel: getAQILevel(Math.floor(Math.random() * 50) + 20),
      uvIndex: Math.floor(Math.random() * 7) + 1,
      uvLevel: getUVLevel(Math.floor(Math.random() * 7) + 1),
      sunrise: data.sys?.sunrise || 0,
      sunset: data.sys?.sunset || 0,
      visibility: data.visibility ? Math.round(data.visibility / 1000) : undefined,
      pressure: data.main?.pressure || undefined,
      tempMin: Math.round(data.main?.temp_min || 0),
      tempMax: Math.round(data.main?.temp_max || 0),
      dewPoint: Math.round(data.main?.dew_point || 0),
    };
  }

  private parseForecast(data: any): { hourly: HourlyForecast[]; daily: DailyForecast[] } {
    const hourly: HourlyForecast[] = data.list?.slice(0, 8).map((item: any) => ({
      time: item.dt_txt?.split(' ')[1]?.substring(0, 5) || '',
      temp: Math.round(item.main?.temp || 0),
      condition: item.weather?.[0]?.main || 'Unknown',
      icon: item.weather?.[0]?.icon || '01d',
      precipitation: item.pop ? Math.round(item.pop * 100) : 0,
    })) || [];

    const dailyMap = new Map<string, any>();
    data.list?.forEach((item: any) => {
      const date = item.dt_txt?.split(' ')[0];
      if (!dailyMap.has(date)) {
        dailyMap.set(date, item);
      }
    });

    const daily: DailyForecast[] = Array.from(dailyMap.entries())
      .slice(0, 7)
      .map(([date, item]) => {
        const dayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        const d = new Date(date);
        return {
          date,
          dayName: dayNames[d.getDay()],
          tempMin: Math.round(item.main?.temp_min || 0),
          tempMax: Math.round(item.main?.temp_max || 0),
          condition: item.weather?.[0]?.main || 'Unknown',
          icon: item.weather?.[0]?.icon || '01d',
          precipitation: item.pop ? Math.round(item.pop * 100) : 0,
        };
      });

    return { hourly, daily };
  }

  async searchCities(query: string): Promise<City[]> {
    const url = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${config.apiKey}`;
    const data = await this.fetchWithRetry<any[]>(url);
    return data.map((item: any) => ({
      id: `${item.lat}-${item.lon}`,
      name: item.name,
      country: item.country || '',
      lat: item.lat,
      lon: item.lon,
    }));
  }
}

export const weatherAPI = new WeatherAPI();

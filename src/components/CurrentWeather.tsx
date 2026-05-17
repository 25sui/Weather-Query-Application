import type { Weather } from '../types';
import { getWeatherIconUrl } from '../api';

interface CurrentWeatherProps {
  weather: Weather;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const CurrentWeather = ({ weather, isFavorite, onToggleFavorite }: CurrentWeatherProps) => {
  const getAQIColor = (level: string) => {
    switch (level) {
      case '优': return 'bg-green-500';
      case '良': return 'bg-yellow-500';
      case '轻度污染': return 'bg-orange-500';
      case '中度污染': return 'bg-red-500';
      default: return 'bg-purple-500';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-white">{weather.city}</h2>
          <p className="text-white/80 capitalize text-sm">{weather.description}</p>
        </div>
        {onToggleFavorite && (
          <button
            onClick={onToggleFavorite}
            className={`text-2xl transition-transform hover:scale-110 ${
              isFavorite ? 'text-yellow-400' : 'text-white/50'
            }`}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        )}
      </div>

      <div className="flex items-end gap-6">
        <img
          src={getWeatherIconUrl(weather.icon)}
          alt={weather.condition}
          className="w-24 h-24"
        />
        <div>
          <div className="text-7xl font-light text-white">
            {weather.temperature}°
          </div>
          <div className="text-white/70 text-sm mt-1">
            最高 {weather.tempMax}° / 最低 {weather.tempMin}°
          </div>
        </div>
      </div>

      {weather.aqi !== undefined && (
        <div className="flex items-center gap-3 bg-white/20 rounded-full px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-white/70">AQI</span>
            <span className="font-semibold text-white">{weather.aqi}</span>
            <span className={`px-2 py-1 rounded-full text-xs text-white font-medium ${getAQIColor(weather.aqiLevel || '')}`}>
              {weather.aqiLevel}
            </span>
          </div>
          <span className="text-white/50 text-sm">适宜户外运动</span>
        </div>
      )}
    </div>
  );
};

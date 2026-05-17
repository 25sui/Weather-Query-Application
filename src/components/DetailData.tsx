import type { Weather } from '../types';
import { formatTime } from '../utils/format';

interface DetailDataProps {
  weather: Weather;
}

export const DetailData = ({ weather }: DetailDataProps) => {
  const getWindLevel = (speedKmh: number): string => {
    if (speedKmh < 2) return '0级';
    if (speedKmh < 6) return '1级';
    if (speedKmh < 12) return '2级';
    if (speedKmh < 20) return '3级';
    if (speedKmh < 29) return '4级';
    if (speedKmh < 39) return '5级';
    if (speedKmh < 50) return '6级';
    if (speedKmh < 62) return '7级';
    if (speedKmh < 75) return '8级';
    if (speedKmh < 89) return '9级';
    if (speedKmh < 103) return '10级';
    if (speedKmh < 118) return '11级';
    return '12级';
  };

  const getVisibilityStatus = (km: number): string => {
    if (km >= 10) return '视野良好';
    if (km >= 5) return '一般';
    if (km >= 1) return '较差';
    return '很差';
  };

  const getFeelsLikeStatus = (temp: number): string => {
    if (temp < 10) return '寒冷';
    if (temp < 18) return '偏凉';
    if (temp < 24) return '舒适';
    if (temp < 30) return '较舒适';
    return '炎热';
  };

  const details = [
    {
      icon: '☀️',
      label: '紫外线',
      value: weather.uvIndex?.toString() || '--',
      subtext: weather.uvLevel || '--',
    },
    {
      icon: '🌙',
      label: '日落',
      value: formatTime(weather.sunset),
      subtext: `日出 ${formatTime(weather.sunrise)}`,
    },
    {
      icon: '💨',
      label: '风',
      value: getWindLevel(weather.windSpeed),
      subtext: weather.windDirection,
    },
    {
      icon: '💧',
      label: '湿度',
      value: `${weather.humidity}%`,
      subtext: weather.dewPoint !== undefined ? `露点 ${weather.dewPoint}°` : '--',
    },
    {
      icon: '👁️',
      label: '能见度',
      value: weather.visibility !== undefined ? `${weather.visibility}km` : '--',
      subtext: weather.visibility !== undefined ? getVisibilityStatus(weather.visibility) : '--',
    },
    {
      icon: '🌡️',
      label: '体感',
      value: `${weather.feelsLike}°`,
      subtext: getFeelsLikeStatus(weather.feelsLike),
    },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-white">详细数据</h3>
      <div className="grid grid-cols-2 gap-3">
        {details.map((detail, index) => (
          <div
            key={index}
            className="bg-white/20 rounded-xl p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{detail.icon}</span>
              <span className="text-white/70 text-sm">{detail.label}</span>
            </div>
            <div className="text-2xl font-bold text-white">{detail.value}</div>
            <div className="text-white/60 text-xs mt-1">{detail.subtext}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

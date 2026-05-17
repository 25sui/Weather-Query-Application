import type { HourlyForecast, DailyForecast } from '../types';
import { getWeatherIconUrl } from '../api';

interface ForecastProps {
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export const Forecast = ({ hourly, daily }: ForecastProps) => {
  return (
    <div className="space-y-4">
      <div className="bg-white/20 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm text-white/70">🌧️</span>
          <span className="text-sm font-medium text-white">降雨预报</span>
        </div>
        <p className="text-white/80 text-sm">未来 2 小时内无降水。</p>
      </div>

      <div className="bg-white/20 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-white/70">⏰</span>
          <span className="text-sm font-medium text-white">每小时预报</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {hourly.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 text-center min-w-[60px]"
            >
              <div className="text-white/60 text-xs mb-1">{index === 0 ? '现在' : item.time}</div>
              <img
                src={getWeatherIconUrl(item.icon)}
                alt={item.condition}
                className="w-10 h-10 mx-auto mb-1"
              />
              <div className="text-white font-medium text-sm">{item.temp}°</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white/20 rounded-2xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-white/70">📅</span>
          <span className="text-sm font-medium text-white">10天预报</span>
        </div>
        <div className="space-y-3">
          {daily.slice(0, 5).map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4"
            >
              <div className="w-14 text-white/80 text-sm">{item.dayName}</div>
              <img
                src={getWeatherIconUrl(item.icon)}
                alt={item.condition}
                className="w-8 h-8"
              />
              <div className="flex-1 flex items-center gap-2">
                <div className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-400 to-yellow-400 rounded-full"
                    style={{ 
                      width: '100%',
                    }}
                  />
                </div>
                <span className="text-white/60 text-xs">{item.tempMin}°-{item.tempMax}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

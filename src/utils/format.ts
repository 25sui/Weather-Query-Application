export const formatTemperature = (temp: number, unit: 'celsius' | 'fahrenheit' = 'celsius'): string => {
  if (unit === 'fahrenheit') {
    return `${Math.round(temp * 9/5 + 32)}°F`;
  }
  return `${temp}°C`;
};

export const formatTime = (timestamp: number): string => {
  return new Date(timestamp * 1000).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric',
  });
};

export const formatWindSpeed = (speedKmh: number): string => {
  return `${speedKmh} km/h`;
};

export const getWeatherEmoji = (condition: string): string => {
  const emojiMap: Record<string, string> = {
    'Clear': '☀️',
    'Clouds': '☁️',
    'Rain': '🌧️',
    'Drizzle': '🌦️',
    'Thunderstorm': '⛈️',
    'Snow': '❄️',
    'Mist': '🌫️',
    'Fog': '🌫️',
    'Haze': '🌫️',
    'Dust': '💨',
    'Sand': '💨',
    'Ash': '🌋',
    'Squall': '🌬️',
    'Tornado': '🌪️',
  };
  return emojiMap[condition] || '🌤️';
};

export const getBackgroundGradient = (condition: string): string => {
  const gradientMap: Record<string, string> = {
    'Clear': 'from-yellow-400 via-orange-300 to-blue-400',
    'Clouds': 'from-gray-400 via-gray-500 to-gray-600',
    'Rain': 'from-blue-700 via-blue-500 to-gray-400',
    'Drizzle': 'from-blue-500 via-blue-400 to-gray-400',
    'Thunderstorm': 'from-purple-900 via-purple-700 to-gray-600',
    'Snow': 'from-blue-200 via-white to-blue-300',
    'Mist': 'from-gray-300 via-gray-400 to-gray-500',
    'Fog': 'from-gray-300 via-gray-400 to-gray-500',
    'Haze': 'from-yellow-200 via-orange-200 to-gray-300',
  };
  return gradientMap[condition] || 'from-blue-400 via-blue-500 to-purple-500';
};

import type { WeatherError } from '../types';

export const handleWeatherError = (error: any): WeatherError => {
  if (error.code) {
    return error as WeatherError;
  }

  if (error.message?.includes('Failed to fetch') || error.name === 'TypeError') {
    return {
      code: 'NETWORK_ERROR',
      message: '网络连接失败，请检查您的网络设置',
    };
  }

  return {
    code: 'UNKNOWN',
    message: error.message || '发生了未知错误，请稍后重试',
  };
};

export const getErrorMessage = (error: WeatherError): string => {
  const errorMessages: Record<string, string> = {
    '404': '未找到该城市，请检查城市名称是否正确',
    '401': 'API密钥无效或已过期',
    '429': 'API请求次数超限，请稍后再试',
    'NETWORK_ERROR': '网络连接失败，请检查您的网络设置',
    'UNKNOWN': '发生了未知错误，请稍后重试',
  };

  return errorMessages[error.code] || error.message;
};

export const isRetryableError = (error: WeatherError): boolean => {
  return ['NETWORK_ERROR', '429', 'UNKNOWN'].includes(error.code);
};

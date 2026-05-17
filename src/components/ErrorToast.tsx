import { useEffect } from 'react';
import type { WeatherError } from '../types';
import { getErrorMessage } from '../utils/error';

interface ErrorToastProps {
  error: WeatherError | null;
  onClose: () => void;
}

export const ErrorToast = ({ error, onClose }: ErrorToastProps) => {
  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, onClose]);

  if (!error) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-slide-down">
      <div className="bg-red-500/90 backdrop-blur-md rounded-xl px-6 py-4 shadow-2xl 
                      flex items-center gap-3 max-w-md">
        <span className="text-2xl">⚠️</span>
        <div className="flex-1">
          <div className="text-white font-medium">查询失败</div>
          <div className="text-white/90 text-sm">{getErrorMessage(error)}</div>
        </div>
        <button
          onClick={onClose}
          className="text-white/70 hover:text-white transition-colors"
        >
          ×
        </button>
      </div>
    </div>
  );
};

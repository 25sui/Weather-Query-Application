import { useState, useCallback } from 'react';

interface Position {
  latitude: number;
  longitude: number;
}

interface UseLocationReturn {
  position: Position | null;
  loading: boolean;
  error: string | null;
  getCurrentPosition: () => Promise<Position | null>;
}

export const useLocation = (): UseLocationReturn => {
  const [position, setPosition] = useState<Position | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getCurrentPosition = useCallback((): Promise<Position | null> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        setError('您的浏览器不支持定位功能');
        resolve(null);
        return;
      }

      setLoading(true);
      setError(null);

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = {
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude,
          };
          setPosition(coords);
          setLoading(false);
          resolve(coords);
        },
        (err) => {
          let errorMessage = '获取位置失败';
          switch (err.code) {
            case err.PERMISSION_DENIED:
              errorMessage = '定位权限被拒绝，请手动输入城市';
              break;
            case err.POSITION_UNAVAILABLE:
              errorMessage = '无法获取位置信息，请手动输入城市';
              break;
            case err.TIMEOUT:
              errorMessage = '定位请求超时，请手动输入城市';
              break;
          }
          setError(errorMessage);
          setLoading(false);
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    });
  }, []);

  return {
    position,
    loading,
    error,
    getCurrentPosition,
  };
};

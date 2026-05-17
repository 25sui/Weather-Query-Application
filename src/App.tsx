import { useState, useEffect } from 'react';
import { SearchBar, CurrentWeather, Forecast, DetailData, Favorites, Loading, ErrorToast } from './components';
import { useWeather, useLocation, useFavorites } from './hooks';
import type { City } from './types';
import { getBackgroundGradient } from './utils/format';

function App() {
  const { weather, hourlyForecast, dailyForecast, loading, error, fetchWeather, fetchWeatherByCoords, clearError } = useWeather();
  const { getCurrentPosition, loading: locationLoading, error: locationError } = useLocation();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();
  const [showLocationPrompt, setShowLocationPrompt] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  useEffect(() => {
    if (showLocationPrompt && !weather) {
      handleLocationWeather();
    }
  }, []);

  const handleLocationWeather = async () => {
    setShowLocationPrompt(false);
    const position = await getCurrentPosition();
    if (position) {
      await fetchWeatherByCoords(position.latitude, position.longitude);
    }
  };

  const handleSearch = async (city: string) => {
    await fetchWeather(city);
    setShowLocationPrompt(false);
    setCurrentPage(0);
  };

  const handleFavoriteSelect = (city: City) => {
    fetchWeather(city.name);
    setShowLocationPrompt(false);
    setCurrentPage(0);
  };

  const handleToggleFavorite = () => {
    if (!weather) return;

    const cityId = `${weather.city}-${weather.country}`;
    const cityData: City = {
      id: cityId,
      name: weather.city,
      country: weather.country,
      lat: 0,
      lon: 0,
    };

    if (isFavorite(cityId)) {
      removeFavorite(cityId);
    } else {
      addFavorite(cityData);
    }
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentPage < 2) {
      setCurrentPage(prev => prev + 1);
    }

    if (isRightSwipe && currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  };

  const backgroundGradient = weather
    ? getBackgroundGradient(weather.condition)
    : 'from-blue-400 via-blue-500 to-blue-600';

  return (
    <div className={`min-h-screen bg-gradient-to-b ${backgroundGradient} transition-all duration-1000`}>
      <div className="container mx-auto px-4 py-4 max-w-lg">
        <div className="flex items-center justify-between mb-4 gap-3">
          <h1 className="text-xl font-bold text-white flex-shrink-0">🌤️ 天气</h1>
          <div className="flex items-center gap-2 flex-1">
            <button
              onClick={handleLocationWeather}
              disabled={locationLoading || loading}
              className="bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed
                         backdrop-blur-md rounded-full p-2 transition-all"
              title="定位当前位置"
            >
              {locationLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <span className="text-lg">📍</span>
              )}
            </button>
            <SearchBar onSearch={handleSearch} loading={loading} />
          </div>
        </div>

        {!weather && !loading && showLocationPrompt && (
          <div className="text-center mt-12">
            <button
              onClick={handleLocationWeather}
              disabled={locationLoading}
              className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white 
                         px-8 py-4 rounded-2xl font-medium transition-all
                         disabled:opacity-50 disabled:cursor-not-allowed
                         shadow-xl"
            >
              {locationLoading ? '正在定位...' : '📍 使用当前位置'}
            </button>
            {locationError && (
              <p className="text-white/70 mt-4">{locationError}</p>
            )}
          </div>
        )}

        {loading && <Loading />}

        {error && <ErrorToast error={error} onClose={clearError} />}

        {weather && !loading && (
          <div
            className="relative overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex transition-transform duration-300 ease-out"
              style={{ transform: `translateX(-${currentPage * 100}%)` }}
            >
              <div className="w-full flex-shrink-0 px-2">
                <CurrentWeather
                  weather={weather}
                  isFavorite={isFavorite(`${weather.city}-${weather.country}`)}
                  onToggleFavorite={handleToggleFavorite}
                />
              </div>

              <div className="w-full flex-shrink-0 px-2">
                <Forecast hourly={hourlyForecast} daily={dailyForecast} />
              </div>

              <div className="w-full flex-shrink-0 px-2">
                <DetailData weather={weather} />
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {[0, 1, 2].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    currentPage === page ? 'bg-white w-6' : 'bg-white/40'
                  }`}
                />
              ))}
            </div>

            <div className="flex justify-between mt-2 px-2">
              <span className="text-white/60 text-xs">当前天气</span>
              <span className="text-white/60 text-xs">预报</span>
              <span className="text-white/60 text-xs">详细数据</span>
            </div>
          </div>
        )}

        <div className="mt-6">
          <Favorites
            favorites={favorites}
            onSelect={handleFavoriteSelect}
            onRemove={removeFavorite}
          />
        </div>

        <footer className="mt-8 text-center text-white/60 text-xs">
          <p>数据来源：OpenWeatherMap</p>
        </footer>
      </div>

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        .animate-slide-down {
          animation: slideDown 0.3s ease-out;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

export default App;

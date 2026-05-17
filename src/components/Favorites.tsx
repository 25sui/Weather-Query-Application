import type { City } from '../types';

interface FavoritesProps {
  favorites: City[];
  onSelect: (city: City) => void;
  onRemove: (cityId: string) => void;
}

export const Favorites = ({ favorites, onSelect, onRemove }: FavoritesProps) => {
  if (favorites.length === 0) {
    return null;
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 shadow-xl">
      <h3 className="text-xl font-semibold text-white mb-4">收藏城市</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {favorites.map((city) => (
          <div
            key={city.id}
            className="group relative bg-white/5 hover:bg-white/10 rounded-xl p-4 transition-all cursor-pointer"
            onClick={() => onSelect(city)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(city.id);
              }}
              className="absolute top-2 right-2 w-6 h-6 bg-red-500/80 hover:bg-red-500 
                         rounded-full text-white text-xs opacity-0 group-hover:opacity-100 
                         transition-opacity flex items-center justify-center"
            >
              ×
            </button>
            <div className="text-white font-medium mb-1">{city.name}</div>
            <div className="text-white/60 text-sm">
              {city.country} · {city.lat.toFixed(1)}°, {city.lon.toFixed(1)}°
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

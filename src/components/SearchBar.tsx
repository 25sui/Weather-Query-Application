import { useState, KeyboardEvent, ChangeEvent } from 'react';
import { weatherAPI } from '../api';
import type { City } from '../types';

interface SearchBarProps {
  onSearch: (city: string) => void;
  loading?: boolean;
}

export const SearchBar = ({ onSearch, loading = false }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
      setSuggestions([]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleInputChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2) {
      try {
        const cities = await weatherAPI.searchCities(value);
        setSuggestions(cities);
        setShowSuggestions(true);
      } catch (error) {
        console.error('Failed to search cities:', error);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (city: City) => {
    setQuery(city.name);
    onSearch(city.name);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  return (
    <div className="relative flex-1 max-w-xs">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="搜索城市..."
        className="w-full px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/20 
                   text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50
                   transition-all text-sm"
        disabled={loading}
      />

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white/90 backdrop-blur-md 
                        rounded-xl overflow-hidden shadow-xl z-50">
          {suggestions.map((city) => (
            <button
              key={city.id}
              onClick={() => handleSuggestionClick(city)}
              className="w-full px-3 py-2 text-left hover:bg-blue-100 transition-colors text-gray-800"
            >
              <div className="font-medium text-sm">{city.name}</div>
              <div className="text-xs text-gray-500">
                {city.country}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

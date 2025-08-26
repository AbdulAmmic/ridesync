import { useState, useRef, useEffect } from 'react';
import { 
  FaMapMarkerAlt, 
  FaCheck, 
  FaCrosshairs, 
  FaTimes,
  FaSearch 
} from 'react-icons/fa';

interface Location {
  id: string;
  name: string;
  address?: string;
  type: 'home' | 'work' | 'recent' | 'suggestion';
}

interface LocationInputProps {
  onLocationSelect: (location: Location) => void;
  placeholder: string;
  type: 'pickup' | 'destination';
  value: string;
  onChange: (value: string) => void;
}

const LocationInput = ({ onLocationSelect, placeholder, type, value, onChange }: LocationInputProps) => {
  const [suggestions, setSuggestions] = useState<Location[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Mock location suggestions
  const mockSuggestions: Location[] = [
    { id: '1', name: 'Home', address: '123 Main St', type: 'home' },
    { id: '2', name: 'Work', address: '456 Office Blvd', type: 'work' },
    { id: '3', name: 'Central Station', address: '789 Transit Ave', type: 'recent' },
    { id: '4', name: 'Shopping Mall', address: '321 Retail Rd', type: 'recent' },
    { id: '5', name: 'Airport', address: '654 Terminal Way', type: 'suggestion' },
  ];

  useEffect(() => {
    if (value.length > 2) {
      const filtered = mockSuggestions.filter(location => 
        location.name.toLowerCase().includes(value.toLowerCase()) ||
        (location.address && location.address.toLowerCase().includes(value.toLowerCase()))
      );
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [value]);

  const handleCurrentLocation = () => {
    // In a real app, this would use the browser's geolocation API
    const currentLocation: Location = {
      id: 'current',
      name: 'Current Location',
      type: 'suggestion'
    };
    onLocationSelect(currentLocation);
    onChange('Current Location');
    setSuggestions([]);
  };

  const handleSuggestionClick = (location: Location) => {
    onLocationSelect(location);
    onChange(location.name);
    setSuggestions([]);
    if (inputRef.current) {
      inputRef.current.blur();
    }
  };

  return (
    <div className="relative mb-4">
      {/* Input field with icon */}
      <div className={`flex items-center p-4 bg-white rounded-2xl border-2 ${isFocused ? 'border-blue-500 shadow-md' : 'border-gray-200'} transition-all duration-300`}>
        <div className="mr-3 text-gray-500">
          {type === 'pickup' ? (
            <FaMapMarkerAlt className="w-5 h-5" />
          ) : (
            <FaCheck className="w-5 h-5 text-green-500" />
          )}
        </div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-gray-800 placeholder-gray-500 text-lg"
        />
        {value ? (
          <button 
            onClick={() => onChange('')}
            className="ml-2 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
            aria-label="Clear input"
          >
            <FaTimes className="w-4 h-4" />
          </button>
        ) : (
          <FaSearch className="ml-2 text-gray-400 w-4 h-4" />
        )}
      </div>

      {/* Current location button */}
      {type === 'pickup' && (
        <button
          onClick={handleCurrentLocation}
          className="mt-2 flex items-center text-blue-600 text-sm font-medium px-1 py-1.5 rounded-lg hover:bg-blue-50 transition-colors"
        >
          <FaCrosshairs className="w-3 h-3 mr-1.5" />
          Use current location
        </button>
      )}

      {/* Suggestions dropdown */}
      {suggestions.length > 0 && isFocused && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 z-10 max-h-60 overflow-y-auto">
          {suggestions.map(location => (
            <button
              key={location.id}
              onClick={() => handleSuggestionClick(location)}
              className="w-full text-left p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0 flex items-start"
            >
              <div className="bg-blue-100 p-2 rounded-lg mr-3 mt-0.5">
                <FaMapMarkerAlt className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900 text-left">{location.name}</div>
                {location.address && (
                  <div className="text-sm text-gray-500 text-left mt-1">{location.address}</div>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationInput;
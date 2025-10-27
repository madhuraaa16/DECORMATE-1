import React from 'react';
import { MapPin } from 'lucide-react';

export const LocationInput = ({ location, onLocationChange }) => {
  return (
    <div className="w-full mb-6">
      <h3 className="text-gray-700 font-medium mb-2">Enter your location to get nearby home decor supplier contacts</h3>
      <div className="relative">
        <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          type="text"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          placeholder="Start typing location..."
          className="w-full pl-12 pr-5 py-3 text-black bg-white border-2 border-gray-300 rounded-full focus:outline-none focus:border-rose transition-colors"
        />
      </div>
    </div>
  );
};
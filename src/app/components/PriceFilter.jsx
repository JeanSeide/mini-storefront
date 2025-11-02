'use client'; 

import React from 'react';

export default function PriceFilter({ maxPrice, onPriceChange }) {
  const displayPrice = maxPrice === Infinity ? '' : maxPrice;
  
  const handleChange = (e) => {
    const value = e.target.value;
    const newMax = value === '' ? Infinity : Number(value);
    onPriceChange(newMax);
  };

  return (
    <div className="flex flex-col">
      <label htmlFor="priceMax" className="text-sm font-medium text-gray-700 mb-1">Max Price:</label>
      <input
        type="number"
        id="priceMax"
        name="priceMax"
        min="0"
        placeholder="Max Price (No limit)"
        className="border border-gray-300 rounded-md py-2 px-3 text-base focus:ring-blue-500 focus:border-blue-500 shadow-sm"
        value={displayPrice}
        onChange={handleChange}
      />
    </div>
  );
}
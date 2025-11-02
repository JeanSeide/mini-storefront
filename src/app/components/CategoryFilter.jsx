'use client'; 

import React from 'react';

const CATEGORIES = ['All', 'Electronics', 'Furniture', 'Home Goods'];

export default function CategoryFilter({ currentCategory, onCategoryChange }) {
  return (
    <div className="flex flex-col">
      <label htmlFor="category" className="text-sm font-medium text-gray-700 mb-1">Filter by Category:</label>
      <select
        id="category"
        name="category"
        className="border border-gray-300 rounded-md py-2 px-3 text-base focus:ring-blue-500 focus:border-blue-500 shadow-sm"
        value={currentCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        {CATEGORIES.map(category => (
          <option key={category} value={category}>{category}</option>
        ))}
      </select>
    </div>
  );
}
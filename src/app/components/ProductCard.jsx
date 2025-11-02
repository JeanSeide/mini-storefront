'use client'; 

import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  const isOutOfStock = product.stock <= 0;

  return (
    <div className="border p-4 rounded-lg shadow-lg bg-white transition hover:shadow-xl flex flex-col">
      <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
      <p className="text-2xl font-semibold text-green-600 my-2">${product.price.toFixed(2)}</p>
      <p className="text-sm text-gray-500 mb-3">Category: {product.category}</p>
      
      {/* REQUIRED: Conditional Rendering for Stock */}
      <p className={`font-medium text-sm ${isOutOfStock ? 'text-red-500' : 'text-blue-500'}`}>
        Stock: {isOutOfStock ? 'Out of stock' : product.stock}
      </p>

      {/* REQUIRED: Conditional Rendering for Button */}
      <button
        className={`mt-4 w-full py-2 rounded font-bold transition duration-150 ease-in-out ${
          isOutOfStock 
            ? 'bg-gray-300 text-gray-600 cursor-not-allowed' 
            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md'
        }`}
        disabled={isOutOfStock}
        onClick={() => onAddToCart(product.id)}
      >
        {isOutOfStock ? 'Out of stock' : 'Add to Cart'}
      </button>
    </div>
  );
}
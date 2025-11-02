'use client';

import React from 'react';

export default function CartSummary({ products, cartItems, onDecrement, onReset }) {
  const productMap = new Map(products.map(p => [p.id, p]));
  
  let totalItems = 0;
  let totalPrice = 0;

  const cartList = Object.entries(cartItems).map(([id, quantity]) => {
    const product = productMap.get(id);
    if (!product) return null;

    totalItems += quantity;
    totalPrice += product.price * quantity;

    return (
      <li key={id} className="flex justify-between items-center py-2 border-b border-yellow-200">
        <span className="text-sm font-medium text-gray-700">
          {product.name} ({quantity})
        </span>
        <div className="flex items-center space-x-2">
          <span className="text-md font-bold">${(product.price * quantity).toFixed(2)}</span>
          {/* Decrement Action */}
          <button 
            onClick={() => onDecrement(id)}
            className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1 bg-red-100 rounded"
          >
            -
          </button>
        </div>
      </li>
    );
  }).filter(Boolean);


  return (
    <div className="sticky top-4 p-4 bg-yellow-50 border-2 border-yellow-300 rounded-lg shadow-xl h-fit">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
        🛒 Cart Summary
      </h2>
      
      {cartList.length === 0 ? (
        <p className="text-gray-500 italic">Your cart is empty. Add some items to start shopping!</p>
      ) : (
        <>
          <ul className="mb-4 divide-y divide-yellow-200">{cartList}</ul>
          
          <div className="text-xl font-extrabold flex justify-between pt-2 border-t-2 border-yellow-400">
            <span>Total Price:</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <p className="text-sm text-gray-600 mt-1">Total items: {totalItems}</p>

          {/* Reset Action */}
          <button 
            onClick={onReset}
            className="mt-4 w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 font-semibold transition shadow-lg"
          >
            Reset Cart
          </button>
        </>
      )}
    </div>
  );
}
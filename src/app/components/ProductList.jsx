'use client'; 

import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAddToCart }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* REQUIRED: Lists with Keys */}
      {products.map(product => (
        <ProductCard 
          key={product.id}
          product={product} 
          onAddToCart={onAddToCart} 
        />
      ))}
    </div>
  );
}
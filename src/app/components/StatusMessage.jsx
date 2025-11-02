'use client'; 

import React from 'react';

export default function StatusMessage({ status, message }) {
  let defaultMessage;
  let icon;
  let styles;

  switch (status) {
    case 'loading':
      defaultMessage = 'Loading products and establishing connection...';
      icon = '⏳';
      styles = 'text-blue-600 border-blue-300 bg-blue-50';
      break;
    case 'error':
      defaultMessage = 'Error: Failed to fetch products from the server API.';
      icon = '❌';
      styles = 'text-red-600 border-red-300 bg-red-50';
      break;
    case 'empty':
      defaultMessage = 'No products were found. The store is currently empty.';
      icon = '🔎';
      styles = 'text-gray-600 border-gray-300 bg-gray-100';
      break;
    default:
      return null;
  }

  return (
    <div 
      className={`p-8 mt-8 text-center border-4 rounded-xl shadow-2xl mx-auto max-w-lg ${styles}`}
      role="alert"
    >
      <div className="text-6xl mb-4">{icon}</div>
      <p className="text-xl font-semibold">{message || defaultMessage}</p>
    </div>
  );
}
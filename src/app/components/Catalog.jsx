'use client'; 

import React, { useState, useEffect, useMemo } from 'react';
import ProductList from './ProductList';
import CategoryFilter from './CategoryFilter';
import PriceFilter from './PriceFilter';
import CartSummary from './CartSummary';
import StatusMessage from './StatusMessage';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState({}); 
  const [filters, setFilters] = useState({ category: 'All', priceMax: Infinity });
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        
        if (data.length === 0) {
            setStatus('empty');
        } else {
            setProducts(data);
            setStatus('ready');
        }
      } catch (error) {
        setStatus('error');
        console.error('Fetch error:', error);
      }
    }
    fetchProducts();
    
    const intervalId = setInterval(() => {
      setProducts(prevProducts => {
        const updatedProducts = [...prevProducts];
        const inStock = updatedProducts.filter(p => p.stock > 0);

        if (inStock.length > 0) {
          const randomIndex = Math.floor(Math.random() * inStock.length);
          const productToUpdateId = inStock[randomIndex].id;
          
          const originalIndex = updatedProducts.findIndex(p => p.id === productToUpdateId);
          
          if (originalIndex !== -1) {
            updatedProducts[originalIndex] = {
              ...updatedProducts[originalIndex],
              stock: updatedProducts[originalIndex].stock - 1,
            };
          }
        }
        return updatedProducts;
      });
    }, 5000); 

    return () => clearInterval(intervalId);
  }, []); 
  
  const filteredProducts = useMemo(() => {
      let filtered = products;

      if (filters.category !== 'All') {
          filtered = filtered.filter(p => p.category === filters.category);
      }
      if (filters.priceMax !== Infinity) {
          filtered = filtered.filter(p => p.price <= filters.priceMax);
      }
      return filtered;

  }, [products, filters]); 

  
  const handleFilterChange = (filterName, value) => {
      setFilters(prevFilters => ({
          ...prevFilters,
          [filterName]: value,
      }));
  };

  const handleAddToCart = (productId) => {
      setCartItems(prevCartItems => {
          const newQuantity = (prevCartItems[productId] || 0) + 1;
          return { ...prevCartItems, [productId]: newQuantity };
      });

      setProducts(prevProducts => {
          return prevProducts.map(p => {
              if (p.id === productId && p.stock > 0) {
                  return { ...p, stock: p.stock - 1 };
              }
              return p;
          });
      });
  };

  const handleDecrementCart = (productId) => {
      setCartItems(prevCartItems => {
          const newCart = { ...prevCartItems };
          const currentQuantity = newCart[productId] || 0;

          if (currentQuantity > 1) {
              newCart[productId] = currentQuantity - 1;
          } else {
              delete newCart[productId];
          }
          return newCart;
      });

      setProducts(prevProducts => {
          return prevProducts.map(p => {
              if (p.id === productId) {
                  return { ...p, stock: p.stock + 1 };
              }
              return p;
          });
      });
  };

  const handleResetCart = () => {
    setProducts(prevProducts => {
        const productMap = new Map(prevProducts.map(p => [p.id, p]));
        
        for (const productId in cartItems) {
            const quantity = cartItems[productId];
            const product = productMap.get(productId);
            if (product) {
                productMap.set(productId, { ...product, stock: product.stock + quantity });
            }
        }
        return Array.from(productMap.values());
    });
    
    setCartItems({});
  };

  if (status === 'loading' || status === 'error' ) {
    return <StatusMessage status={status} />;
  }
  if (status === 'ready' && products.length === 0) {
    return <StatusMessage status="empty" />;
  }

  const hasFilterActive = filters.category !== 'All' || filters.priceMax !== Infinity;

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <h1 className="text-4xl font-extrabold mb-6 text-gray-800">React + Next.js Mini-Storefront</h1>
      
      <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6">
        
        {/* Main Content Area */}
        <div className="w-full md:w-3/4">
          <div className="flex flex-wrap gap-4 mb-6">
            <CategoryFilter 
              currentCategory={filters.category} 
              onCategoryChange={(value) => handleFilterChange('category', value)} 
            />
            <PriceFilter 
              maxPrice={filters.priceMax} 
              onPriceChange={(value) => handleFilterChange('priceMax', value)} 
            />
          </div>

          {/* Conditional Rendering: Empty Filter Results */}
          {filteredProducts.length === 0 && hasFilterActive ? (
            <StatusMessage status="empty" message="No products found matching the current filters." />
          ) : (
            <ProductList products={filteredProducts} onAddToCart={handleAddToCart} />
          )}
        </div>
        
        {/* Cart Sidebar */}
        <div className="w-full md:w-1/4">
          <CartSummary 
            products={products} 
            cartItems={cartItems}
            onDecrement={handleDecrementCart} 
            onReset={handleResetCart}
          />
        </div>
      </div>
    </div>
  );
}
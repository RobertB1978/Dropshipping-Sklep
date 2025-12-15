import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, ArrowRight, ShieldCheck, Truck, Clock, Check, Loader2 } from 'lucide-react';
import { Product, AvailabilityStatus } from '../types';
import { fetchProducts } from '../services/dataProvider';

interface StorefrontProps {
  addToCart: (product: Product) => void;
  cartCount: number;
  openCart: () => void;
}

export const Storefront: React.FC<StorefrontProps> = ({ addToCart, cartCount, openCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [addedProductIds, setAddedProductIds] = useState<Set<string>>(new Set());
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
      setLoading(false);
    };
    loadData();
  }, []);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    
    // UI Feedback logic
    setAddedProductIds(prev => new Set(prev).add(product.id));
    setTimeout(() => {
        setAddedProductIds(prev => {
            const next = new Set(prev);
            next.delete(product.id);
            return next;
        });
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin" />
        <span className="ml-4 text-gray-500 font-medium">Loading Store...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold tracking-tight text-gray-900">DropScale<span className="text-blue-600">.</span></span>
            </div>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => setActiveCategory('All')} className={`${activeCategory === 'All' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'} font-medium`}>Shop All</button>
              <button onClick={() => setActiveCategory('Office')} className={`${activeCategory === 'Office' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'} font-medium`}>Office</button>
              <button onClick={() => setActiveCategory('Electronics')} className={`${activeCategory === 'Electronics' ? 'text-blue-600' : 'text-gray-600 hover:text-gray-900'} font-medium`}>Electronics</button>
            </div>
            <div className="flex items-center">
              <button 
                onClick={openCart}
                className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors"
              >
                <ShoppingBag className="w-6 h-6" />
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-blue-600 rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <img 
            className="w-full h-full object-cover opacity-30" 
            src="https://picsum.photos/1920/800?grayscale" 
            alt="Hero Background" 
          />
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Premium Gear for <br/> <span className="text-blue-400">High Performers</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
            Curated dropshipping collections with enterprise-grade logistics. 
            Experience the future of e-commerce.
          </p>
          <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center">
            <button className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10">
              Explore Collection
            </button>
          </div>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex items-center justify-center space-x-4">
              <ShieldCheck className="w-10 h-10 text-blue-600" />
              <div>
                <h3 className="text-lg font-medium text-gray-900">Secure Payments</h3>
                <p className="text-sm text-gray-500">256-bit SSL Encrypted</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Truck className="w-10 h-10 text-blue-600" />
              <div>
                <h3 className="text-lg font-medium text-gray-900">Global Shipping</h3>
                <p className="text-sm text-gray-500">Tracked & Insured</p>
              </div>
            </div>
            <div className="flex items-center justify-center space-x-4">
              <Clock className="w-10 h-10 text-blue-600" />
              <div>
                <h3 className="text-lg font-medium text-gray-900">24/7 Support</h3>
                <p className="text-sm text-gray-500">Human & AI Assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Trending Now</h2>
          <button className="flex items-center text-blue-600 hover:text-blue-700 font-medium">
            View All <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
             <p className="text-gray-500">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isAdded = addedProductIds.has(product.id);
              return (
              <div key={product.id} className="group relative bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="aspect-w-1 aspect-h-1 bg-gray-200 group-hover:opacity-90 overflow-hidden h-64">
                  <img
                    src={product.images[0] || 'https://via.placeholder.com/400'}
                    alt={product.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.compareAtPrice && (
                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                      SALE
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {product.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                    </div>
                    <div className="flex items-center bg-green-50 px-2 py-1 rounded text-xs font-medium text-green-700">
                      <Star className="w-3 h-3 mr-1 fill-current" /> 4.9
                    </div>
                  </div>
                  
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <span className="text-xl font-bold text-gray-900">${product.price}</span>
                      {product.compareAtPrice && (
                        <span className="ml-2 text-sm text-gray-400 line-through">${product.compareAtPrice}</span>
                      )}
                    </div>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center ${
                        product.availability === AvailabilityStatus.OUT_OF_STOCK
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : isAdded 
                            ? 'bg-green-600 text-white scale-105'
                            : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                      disabled={product.availability === AvailabilityStatus.OUT_OF_STOCK || isAdded}
                    >
                      {product.availability === AvailabilityStatus.OUT_OF_STOCK ? (
                          'Sold Out'
                      ) : isAdded ? (
                          <><Check className="w-4 h-4 mr-1" /> Added</>
                      ) : (
                          'Add to Cart'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-base text-gray-400">
            &copy; 2024 DropScale Enterprise. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};
import React, { useState } from 'react';
import { Storefront } from './components/Storefront';
import { AdminDashboard } from './components/AdminDashboard';
import { Product } from './types';
import { ShoppingBag, X, Minus, Plus, CreditCard } from 'lucide-react';

const App: React.FC = () => {
  // Simple view switcher to demonstrate both sides of the application
  // In a real app, this would be handled by React Router with protected routes
  const [currentView, setCurrentView] = useState<'store' | 'admin'>('store');
  const [cart, setCart] = useState<{product: Product, quantity: number}[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
       if (item.product.id === productId) {
         const newQty = Math.max(1, item.quantity + delta);
         return { ...item, quantity: newQty };
       }
       return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="relative">
      {/* Dev Switcher - Only for Demo */}
      <div className="fixed bottom-4 left-4 z-[100] bg-black text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-4 text-xs font-mono opacity-80 hover:opacity-100 transition-opacity">
        <span>VIEW MODE:</span>
        <button 
          onClick={() => setCurrentView('store')}
          className={`px-2 py-1 rounded ${currentView === 'store' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
        >
          STORE
        </button>
        <button 
          onClick={() => setCurrentView('admin')}
          className={`px-2 py-1 rounded ${currentView === 'admin' ? 'bg-blue-600' : 'hover:bg-gray-700'}`}
        >
          ADMIN
        </button>
      </div>

      {currentView === 'store' ? (
        <Storefront 
          addToCart={addToCart} 
          cartCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
          openCart={() => setIsCartOpen(true)}
        />
      ) : (
        <AdminDashboard />
      )}

      {/* Cart Drawer Overlay */}
      {isCartOpen && currentView === 'store' && (
        <div className="fixed inset-0 z-[60] overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setIsCartOpen(false)}></div>
          <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
            <div className="w-full h-full flex flex-col bg-white shadow-xl transform transition-transform">
              <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                <div className="flex items-start justify-between">
                  <h2 className="text-lg font-medium text-gray-900">Shopping Cart</h2>
                  <button onClick={() => setIsCartOpen(false)} className="ml-3 h-7 w-7 text-gray-400 hover:text-gray-500">
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="mt-8">
                  {cart.length === 0 ? (
                    <div className="text-center py-12">
                      <ShoppingBag className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500">Your cart is empty.</p>
                      <button onClick={() => setIsCartOpen(false)} className="mt-4 text-blue-600 font-medium">Continue Shopping</button>
                    </div>
                  ) : (
                    <div className="flow-root">
                      <ul className="-my-6 divide-y divide-gray-200">
                        {cart.map(({ product, quantity }) => (
                          <li key={product.id} className="py-6 flex">
                            <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                              <img src={product.images[0]} alt={product.title} className="w-full h-full object-center object-cover" />
                            </div>
                            <div className="ml-4 flex-1 flex flex-col">
                              <div>
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                  <h3>{product.title}</h3>
                                  <p className="ml-4">${(product.price * quantity).toFixed(2)}</p>
                                </div>
                                <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                              </div>
                              <div className="flex-1 flex items-end justify-between text-sm">
                                <div className="flex items-center border border-gray-300 rounded">
                                  <button onClick={() => updateQuantity(product.id, -1)} className="p-1 hover:bg-gray-100"><Minus className="w-3 h-3" /></button>
                                  <span className="px-2">{quantity}</span>
                                  <button onClick={() => updateQuantity(product.id, 1)} className="p-1 hover:bg-gray-100"><Plus className="w-3 h-3" /></button>
                                </div>
                                <button type="button" onClick={() => removeFromCart(product.id)} className="font-medium text-blue-600 hover:text-blue-500">Remove</button>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {cart.length > 0 && (
                <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                  <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                    <p>Subtotal</p>
                    <p>${cartTotal.toFixed(2)}</p>
                  </div>
                  <p className="mt-0.5 text-sm text-gray-500 mb-4">Shipping and taxes calculated at checkout.</p>
                  <button className="w-full flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-slate-900 hover:bg-slate-800">
                    <CreditCard className="w-5 h-5 mr-2" /> Checkout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
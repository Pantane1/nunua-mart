import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { Link } from 'react-router-dom';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  const { showToast } = useToast();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate processing delay
    setTimeout(() => {
      clearCart();
      showToast('Order placed successfully! We will contact you shortly.', 'success');
      setIsCheckingOut(false);
      onClose();
    }, 1500);
  };

  const handleRemoveAll = () => {
    if (window.confirm('Are you sure you want to remove all items from your cart?')) {
        clearCart();
        showToast('Cart cleared', 'info');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex pointer-events-none">
        <div className="pointer-events-auto w-screen max-w-md transform transition-transform bg-white shadow-xl flex flex-col h-full animate-[slideInRight_0.3s_ease-out]">
            
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-6 bg-gray-50 border-b border-gray-100">
            <h2 className="text-lg font-medium text-gray-900" id="slide-over-title">Shopping Cart ({cartItems.length})</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
              <X size={24} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="bg-gray-100 p-6 rounded-full">
                    <ShoppingBag size={48} className="text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">Your cart is empty</h3>
                <p className="text-gray-500 max-w-xs">Looks like you haven't added anything to your cart yet.</p>
                <button 
                    onClick={onClose}
                    className="mt-4 px-6 py-2 bg-primary text-white rounded-lg hover:bg-green-700 transition-colors shadow-md"
                >
                    Start Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex justify-end">
                  <button 
                    onClick={handleRemoveAll}
                    className="text-xs font-medium text-red-500 hover:text-red-700 flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={14} /> Remove All
                  </button>
                </div>

                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-white">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3><Link to={`/products/${item.slug}`} onClick={onClose} className="hover:text-primary transition-colors">{item.name}</Link></h3>
                          <p className="ml-4 whitespace-nowrap">KSh {item.price * item.quantity}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm mt-2">
                        <div className="flex items-center border border-gray-300 rounded-md">
                           <button 
                             onClick={() => updateQuantity(item.id, item.quantity - 1)}
                             className="p-1 hover:bg-gray-100 text-gray-600 disabled:opacity-50"
                             disabled={item.quantity <= 1}
                             aria-label="Decrease quantity"
                           >
                             <Minus size={14} />
                           </button>
                           <span className="px-2 font-medium text-gray-900 min-w-[1.5rem] text-center">{item.quantity}</span>
                           <button 
                             onClick={() => updateQuantity(item.id, item.quantity + 1)}
                             className="p-1 hover:bg-gray-100 text-gray-600"
                             aria-label="Increase quantity"
                           >
                             <Plus size={14} />
                           </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="font-medium text-red-500 hover:text-red-700 flex items-center gap-1 transition-colors"
                        >
                          <Trash2 size={14} /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="border-t border-gray-200 px-4 py-6 sm:px-6 bg-gray-50">
              <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                <p>Subtotal</p>
                <p>KSh {cartTotal}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-6">Shipping and taxes calculated at checkout.</p>
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full flex items-center justify-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-bold text-white shadow-sm hover:bg-green-700 transition-all active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isCheckingOut ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : 'Checkout'}
              </button>
              <div className="mt-6 flex justify-center text-center text-sm text-gray-500">
                <p>
                  or{' '}
                  <button
                    type="button"
                    className="font-medium text-primary hover:text-green-500"
                    onClick={onClose}
                  >
                    Continue Shopping
                    <span aria-hidden="true"> &rarr;</span>
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};

export default CartDrawer;

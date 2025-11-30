import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Minus, Plus } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const incrementQty = (e: React.MouseEvent) => {
    e.preventDefault();
    setQuantity(q => q + 1);
  };

  const decrementQty = (e: React.MouseEvent) => {
    e.preventDefault();
    setQuantity(q => (q > 1 ? q - 1 : 1));
  };

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    if (!isNaN(val) && val >= 1) {
      setQuantity(val);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent navigation if clicking the button inside the Link
    addToCart(product, quantity);
    setQuantity(1); // Reset to 1 after adding for better UX on list views
  };

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col h-full">
      <Link to={`/products/${product.slug}`} className="relative group block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-xs font-semibold text-gray-700">
          {product.category}
        </div>
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/products/${product.slug}`}>
          <h3 className="text-lg font-semibold text-gray-900 hover:text-primary transition-colors mb-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>
        
        <div className="mt-auto space-y-3">
          <span className="text-xl font-bold text-gray-900 block">
            <span className="text-sm text-gray-500 font-normal mr-0.5">KSh</span>
            {product.price}
          </span>
          
          <div className="flex items-center gap-2">
            <div className="flex items-center border border-gray-200 rounded-lg h-9 bg-gray-50 overflow-hidden">
                <button 
                    onClick={decrementQty}
                    className="px-2 h-full text-gray-600 hover:text-primary hover:bg-gray-100 border-r border-gray-200 transition-colors flex items-center justify-center"
                    aria-label="Decrease quantity"
                >
                    <Minus size={14} />
                </button>
                <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={handleQuantityChange}
                    onClick={(e) => e.preventDefault()}
                    className="w-10 h-full text-center text-sm font-medium text-gray-900 bg-transparent focus:outline-none appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    aria-label="Quantity"
                />
                <button 
                    onClick={incrementQty}
                    className="px-2 h-full text-gray-600 hover:text-primary hover:bg-gray-100 border-l border-gray-200 transition-colors flex items-center justify-center"
                    aria-label="Increase quantity"
                >
                    <Plus size={14} />
                </button>
            </div>
            <button 
                onClick={handleAddToCart}
                className="flex-1 bg-primary hover:bg-green-700 text-white h-9 rounded-lg shadow-sm transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 text-sm font-bold"
                aria-label={`Add ${quantity} ${product.name} to cart`}
            >
                <ShoppingCart size={16} /> Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
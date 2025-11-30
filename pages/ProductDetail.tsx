import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Check, Star } from 'lucide-react';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find(p => p.slug === slug);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
        <Link to="/products" className="text-primary hover:underline">Return to Shop</Link>
      </div>
    );
  }

  // Related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": product.description,
    "sku": `NUNUA-${product.id}`,
    "offers": {
      "@type": "Offer",
      "url": `https://nunua-supermarket.com/products/${product.slug}`,
      "priceCurrency": "KES",
      "price": product.price,
      "availability": "https://schema.org/InStock",
      "itemCondition": "https://schema.org/NewCondition"
    }
  };

  return (
    <>
      <SEO 
        title={product.name}
        description={product.description}
        keywords={product.keywords}
        jsonLd={jsonLd}
      />

      <div className="bg-white min-h-screen pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Breadcrumb / Back */}
          <div className="mb-8">
            <Link to="/products" className="inline-flex items-center text-gray-500 hover:text-primary transition-colors">
              <ArrowLeft size={16} className="mr-2" /> Back to Products
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Image Section */}
            <div className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover max-h-[500px]" 
              />
            </div>

            {/* Info Section */}
            <div className="flex flex-col justify-center">
              <span className="text-sm font-bold text-primary tracking-wide uppercase mb-2">{product.category}</span>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center mb-6">
                 <div className="flex text-yellow-400">
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                    <Star size={18} fill="currentColor" />
                 </div>
                 <span className="text-gray-500 text-sm ml-2">(12 reviews)</span>
              </div>

              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-baseline mb-8">
                <span className="text-3xl font-bold text-gray-900">KSh {product.price}</span>
                {product.name.includes('/kg') && <span className="text-gray-500 ml-2">/ kg</span>}
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-gray-300 rounded-lg">
                    <button 
                        onClick={decrementQty}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-50 border-r border-gray-300 transition-colors"
                        aria-label="Decrease quantity"
                    >
                        -
                    </button>
                    <span className="px-4 py-2 font-medium text-gray-900 min-w-[3rem] text-center">{quantity}</span>
                    <button 
                        onClick={incrementQty}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-50 border-l border-gray-300 transition-colors"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>
                </div>
                <button 
                    onClick={handleAddToCart}
                    className="flex-1 bg-primary hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
                >
                  <ShoppingCart size={20} /> Add to Cart
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-primary" /> In Stock
                </div>
                <div className="flex items-center gap-2">
                   <Check size={16} className="text-primary" /> Guaranteed Fresh
                </div>
                <div className="flex items-center gap-2">
                   <Check size={16} className="text-primary" /> Next Day Delivery
                </div>
                 <div className="flex items-center gap-2">
                   <Check size={16} className="text-primary" /> Secure Payment
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-gray-100 pt-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map(p => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductDetail;

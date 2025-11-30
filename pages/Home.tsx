import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Truck, ShieldCheck, Clock } from 'lucide-react';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const Home: React.FC = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <>
      <SEO 
        title="Home" 
        description="Welcome to Nunua Supermarket - Nairobi's freshest online grocery store." 
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "GroceryStore",
          "name": "Nunua Supermarket",
          "url": "https://nunua-supermarket.com",
          "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Moi Avenue",
            "addressLocality": "Nairobi",
            "addressCountry": "KE"
          }
        }}
      />

      {/* Hero Section */}
      <section className="relative bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 flex flex-col-reverse lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Fresh Groceries <br />
              <span className="text-primary">Delivered to You</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Shop the finest selection of local produce, dairy, bakery items, and household essentials. Fast delivery across Nairobi.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Link to="/products" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-green-700 transition-colors shadow-lg hover:shadow-xl">
                Shop Now
              </Link>
              <Link to="/categories" className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
                View Categories
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md lg:max-w-full">
            <img 
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
              alt="Fresh vegetables in a market" 
              className="w-full h-auto rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-gray-50">
              <div className="bg-green-100 p-3 rounded-full text-primary">
                <Truck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Fast Delivery</h3>
                <p className="text-sm text-gray-500">Same-day delivery in Nairobi</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-gray-50">
              <div className="bg-green-100 p-3 rounded-full text-primary">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Quality Guarantee</h3>
                <p className="text-sm text-gray-500">100% fresh or money back</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-6 rounded-xl bg-gray-50">
              <div className="bg-green-100 p-3 rounded-full text-primary">
                <Clock size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Open Everyday</h3>
                <p className="text-sm text-gray-500">We are open 7 days a week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
            <Link to="/categories" className="text-primary font-medium hover:text-green-700 flex items-center">
              View All <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.slice(0, 6).map((category, idx) => (
               <Link 
                key={idx} 
                to={`/products?category=${category}`}
                className="group block text-center"
               >
                 <div className="aspect-square bg-gray-100 rounded-xl mb-3 overflow-hidden relative">
                    <div className="absolute inset-0 bg-primary/10 group-hover:bg-primary/20 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center text-4xl text-gray-300 select-none font-bold opacity-30">
                        {category[0]}
                    </div>
                 </div>
                 <span className="font-medium text-gray-900 group-hover:text-primary transition-colors">{category}</span>
               </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Weekly Specials</h2>
            <p className="text-gray-600 mt-2">Grab these deals before they are gone!</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/products" className="inline-block px-8 py-3 border border-gray-300 font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 transition-colors">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-secondary rounded-2xl p-8 md:p-12 lg:p-16 text-center text-white relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">Get 20% Off Your First Order</h2>
                    <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">Use code <span className="font-bold bg-white/20 px-2 py-1 rounded">FRESH20</span> at checkout. Valid on all fresh produce categories.</p>
                    <Link to="/products" className="inline-block bg-white text-secondary font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors">
                        Start Shopping
                    </Link>
                </div>
                <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            </div>
         </div>
      </section>
    </>
  );
};

export default Home;

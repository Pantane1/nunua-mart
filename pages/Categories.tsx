import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { categories } from '../data/products';
import { ArrowRight } from 'lucide-react';

const categoryImages: Record<string, string> = {
  'Fruits': 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80',
  'Dairy': 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=600&q=80',
  'Bakery': 'https://images.unsplash.com/photo-1509440159596-0249088b7280?auto=format&fit=crop&w=600&q=80',
  'Beverages': 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80',
  'Grains': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
  'Snacks': 'https://images.unsplash.com/photo-1621939514649-28b12e81658b?auto=format&fit=crop&w=600&q=80',
  'Pantry': 'https://images.unsplash.com/photo-1584263347416-85a696b4eda7?auto=format&fit=crop&w=600&q=80',
};

const Categories: React.FC = () => {
  return (
    <>
      <SEO 
        title="Categories" 
        description="Browse product categories at Nunua Supermarket."
      />
      
      <div className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">Find exactly what you need by browsing our organized aisles.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
                <Link 
                    key={index}
                    to={`/products?category=${category}`}
                    className="group relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-100 hover:shadow-lg transition-all duration-300"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                    <img 
                        src={categoryImages[category] || `https://picsum.photos/seed/${category}/600/400`} 
                        alt={category}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                        <h3 className="text-2xl font-bold text-white mb-2">{category}</h3>
                        <div className="flex items-center text-primary font-medium opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                            Explore <ArrowRight size={16} className="ml-2" />
                        </div>
                    </div>
                </Link>
            ))}
        </div>
      </div>
    </>
  );
};

export default Categories;

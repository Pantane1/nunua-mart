import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import SEO from '../components/SEO';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const ProductList: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Read state directly from URL
  const searchParam = searchParams.get('search') || '';
  const categoryParam = searchParams.get('category') || '';
  
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchParam.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchParam.toLowerCase());
      const matchesCategory = categoryParam ? product.category === categoryParam : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchParam, categoryParam]);

  const handleSearchChange = (val: string) => {
    setSearchParams(prev => {
        const next = new URLSearchParams(prev);
        if (val) next.set('search', val);
        else next.delete('search');
        return next;
    }, { replace: true });
  };

  const handleCategoryChange = (category: string) => {
    setSearchParams(prev => {
        const next = new URLSearchParams(prev);
        // Toggle category
        if (next.get('category') === category) {
            next.delete('category');
        } else {
            next.set('category', category);
        }
        return next;
    });
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  return (
    <>
      <SEO 
        title="Products" 
        description="Browse our wide selection of fresh fruits, vegetables, dairy, bakery items and more."
      />
      
      <div className="bg-green-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Products</h1>
            <p className="text-gray-600">Discover quality products sourced for your home.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <div className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white p-6 rounded-xl border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <SlidersHorizontal size={18} /> Filters
                </h3>
                {(searchParam || categoryParam) && (
                  <button 
                    onClick={clearAllFilters}
                    className="text-xs text-red-500 hover:text-red-700 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              <div className="mb-6">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchParam}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                  />
                  <Search size={16} className="absolute left-3 top-2.5 text-gray-400" />
                  {searchParam && (
                     <button 
                        onClick={() => handleSearchChange('')}
                        className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                     >
                        <X size={14} />
                     </button>
                  )}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3 text-gray-700">Categories</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer group">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${categoryParam === '' ? 'bg-primary border-primary' : 'border-gray-300 group-hover:border-primary'}`}>
                        {categoryParam === '' && <div className="w-2 h-2 bg-white rounded-sm" />}
                      </div>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={categoryParam === ''} 
                        onChange={() => handleCategoryChange('')} 
                      />
                      <span className={`text-sm ${categoryParam === '' ? 'text-primary font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>All Products</span>
                  </label>
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-2 cursor-pointer group">
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${categoryParam === category ? 'bg-primary border-primary' : 'border-gray-300 group-hover:border-primary'}`}>
                         {categoryParam === category && <div className="w-2 h-2 bg-white rounded-sm" />}
                      </div>
                      <input 
                        type="checkbox" 
                        className="hidden" 
                        checked={categoryParam === category} 
                        onChange={() => handleCategoryChange(category)} 
                      />
                      <span className={`text-sm ${categoryParam === category ? 'text-primary font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>{category}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
             <div className="mb-6 flex items-center justify-between">
                <p className="text-gray-600">Showing <span className="font-bold text-gray-900">{filteredProducts.length}</span> products</p>
             </div>

             {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
             ) : (
               <div className="text-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  <p className="text-xl text-gray-500 font-medium">No products found matching your criteria.</p>
                  <button 
                    onClick={clearAllFilters}
                    className="mt-4 text-primary font-medium hover:underline"
                  >
                    Clear filters to see all products
                  </button>
               </div>
             )}
          </div>

        </div>
      </div>
    </>
  );
};

export default ProductList;
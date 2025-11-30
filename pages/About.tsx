import React from 'react';
import SEO from '../components/SEO';
import { Store, Users, Heart } from 'lucide-react';

const About: React.FC = () => {
  return (
    <>
      <SEO 
        title="About Us" 
        description="Learn more about Nunua Supermarket and our mission to provide fresh groceries in Nairobi."
      />
      
      <div className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-bold text-gray-900 mb-6">About Nunua Supermarket</h1>
                <p className="text-lg text-gray-600 leading-relaxed">
                    Founded in 2023, Nunua Supermarket started with a simple mission: to make high-quality, fresh groceries accessible to every household in Nairobi at affordable prices.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center mb-20">
                <div className="p-6">
                    <div className="w-16 h-16 bg-green-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <Store size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Local Sourcing</h3>
                    <p className="text-gray-600">We work directly with local farmers to bring you the freshest produce while supporting the local economy.</p>
                </div>
                <div className="p-6">
                    <div className="w-16 h-16 bg-green-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <Users size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Customer First</h3>
                    <p className="text-gray-600">Our customers are at the heart of everything we do. We strive to provide exceptional service every single day.</p>
                </div>
                <div className="p-6">
                    <div className="w-16 h-16 bg-green-100 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <Heart size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Community</h3>
                    <p className="text-gray-600">We believe in giving back. We regularly participate in community food drives and sustainability initiatives.</p>
                </div>
            </div>

            <div className="bg-green-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
                <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Promise</h2>
                    <p className="text-gray-700 mb-4">
                        At Nunua, we promise freshness. If you are not satisfied with the quality of any perishable item, we will replace it or refund you, no questions asked.
                    </p>
                    <p className="text-gray-700">
                        We are committed to reducing our environmental footprint by using eco-friendly packaging and optimizing our delivery routes.
                    </p>
                </div>
                <div className="flex-1">
                    <img 
                        src="https://images.unsplash.com/photo-1604719312566-b72d8f90f327?auto=format&fit=crop&w=800&q=80" 
                        alt="Supermarket Interior" 
                        className="rounded-xl shadow-lg w-full"
                    />
                </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default About;

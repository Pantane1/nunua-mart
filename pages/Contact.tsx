import React from 'react';
import SEO from '../components/SEO';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <>
      <SEO 
        title="Contact Us" 
        description="Get in touch with Nunua Supermarket. Location, phone number and email."
      />
      
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900">Contact Us</h1>
                <p className="text-gray-600 mt-2">We'd love to hear from you. Here's how you can reach us.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Contact Info Cards */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <div className="flex items-start space-x-4">
                            <MapPin className="text-primary flex-shrink-0" size={24} />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Our Location</h3>
                                <p className="text-gray-600">123 Moi Avenue, CBD</p>
                                <p className="text-gray-600">Nairobi, Kenya</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <div className="flex items-start space-x-4">
                            <Phone className="text-primary flex-shrink-0" size={24} />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Phone Number</h3>
                                <p className="text-gray-600">+254 700 123 456</p>
                                <p className="text-gray-500 text-sm mt-1">Mon-Fri 8am to 6pm</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <div className="flex items-start space-x-4">
                            <Mail className="text-primary flex-shrink-0" size={24} />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Email</h3>
                                <p className="text-gray-600">support@nunua.co.ke</p>
                                <p className="text-gray-600">sales@nunua.co.ke</p>
                            </div>
                        </div>
                    </div>
                     <div className="bg-white p-6 rounded-xl shadow-sm">
                        <div className="flex items-start space-x-4">
                            <Clock className="text-primary flex-shrink-0" size={24} />
                            <div>
                                <h3 className="font-bold text-gray-900 mb-1">Working Hours</h3>
                                <p className="text-gray-600">Weekdays: 8:00 AM - 9:00 PM</p>
                                <p className="text-gray-600">Weekends: 9:00 AM - 8:00 PM</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white p-8 rounded-xl shadow-sm">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Send us a message</h2>
                        <form onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="John" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                    <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                                <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="john@example.com" />
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                                <textarea rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="submit" className="w-full bg-primary hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </>
  );
};

export default Contact;

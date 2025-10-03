import React from 'react';
import { Carousel } from '@/components/Carousel';
import { Coffee, Shield, Zap } from 'lucide-react';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Carousel />

        <div className="mt-16 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to CoffeePro
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Your premier destination for managing and discovering exceptional coffee products. 
            Experience the perfect blend of quality and convenience.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Coffee className="w-8 h-8 text-amber-900" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Premium Selection</h3>
            <p className="text-gray-600">
              Curated collection of the finest coffee products from around the world
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-amber-900" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Secure Management</h3>
            <p className="text-gray-600">
              Enterprise-level security for all your product management needs
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-amber-900" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Fast & Efficient</h3>
            <p className="text-gray-600">
              Lightning-fast product search and filtering capabilities
            </p>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-amber-900 to-amber-700 rounded-2xl shadow-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-amber-100 mb-8">
            Join thousands of coffee enthusiasts managing their products with CoffeePro
          </p>
          <div className="text-6xl mb-4">☕</div>
        </div>
      </div>
    </div>
  );
};
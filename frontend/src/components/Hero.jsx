import React from 'react';
import { ChefHat, Clock, MapPin } from 'lucide-react';
import { restaurantInfo } from '../mock';

export const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-20 min-h-screen flex items-center" style={{ background: 'var(--color-primary)' }}>
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/80 px-4 py-2 rounded-full">
              <ChefHat size={20} className="text-gray-900" />
              <span className="text-sm font-medium text-gray-900">Locally Sourced Ingredients</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              {restaurantInfo.name}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 font-medium">
              {restaurantInfo.tagline}
            </p>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {restaurantInfo.description}
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <button onClick={() => scrollToSection('reservation')} className="btn-primary">
                Reserve a Table
              </button>
              <button onClick={() => scrollToSection('menu')} className="btn-secondary">
                View Menu
              </button>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 pt-6">
              <div className="flex items-center space-x-2">
                <Clock size={20} className="text-gray-700" />
                <span className="text-sm text-gray-700">Open Daily</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin size={20} className="text-gray-700" />
                <span className="text-sm text-gray-700">Downtown District</span>
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-gray-900 mb-2">500+</div>
              <div className="text-gray-600">Happy Customers</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-gray-900 mb-2">50+</div>
              <div className="text-gray-600">Menu Items</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-gray-900 mb-2">4.9</div>
              <div className="text-gray-600">Rating Score</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl font-bold text-gray-900 mb-2">5</div>
              <div className="text-gray-600">Years Serving</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
import React from 'react';
import { Sparkles } from 'lucide-react';
import { chefSpecials } from '../mock';

export const ChefSpecials = () => {
  return (
    <section id="specials" className="section" style={{ background: 'var(--color-primary)' }}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-full mb-4">
            <Sparkles size={20} />
            <span className="text-sm font-medium">Featured Dishes</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Chef's Specials</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Handpicked by our chef, these signature dishes showcase the best of our culinary creativity
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {chefSpecials.map((special) => (
            <div key={special.id} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={special.image}
                  alt={special.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-full font-bold">
                  ${special.price}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{special.name}</h3>
                <p className="text-gray-600 leading-relaxed">{special.description}</p>
                <button className="btn-primary w-full mt-6">Order Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
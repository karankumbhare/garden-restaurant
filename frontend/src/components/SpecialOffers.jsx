import React from 'react';
import { Tag, Calendar } from 'lucide-react';
import { specialOffers } from '../mock';

export const SpecialOffers = () => {
  return (
    <section id="offers" className="section" style={{ background: 'var(--color-white)' }}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Special Offers</h2>
          <div className="w-24 h-1 bg-gray-900 mx-auto mb-4"></div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Don't miss out on our exclusive deals and promotions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {specialOffers.map((offer) => (
            <div key={offer.id} className="card relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-gray-900 text-white px-4 py-2 rounded-full font-bold text-sm">
                {offer.discount}
              </div>
              <div className="mb-4">
                <Tag size={32} className="text-gray-900" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{offer.title}</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">{offer.description}</p>
              <div className="flex items-center text-sm text-gray-600 mt-4">
                <Calendar size={16} className="mr-2" />
                <span>{offer.validUntil}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
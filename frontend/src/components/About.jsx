import React from 'react';
import { Users, Heart, Award } from 'lucide-react';
import { restaurantInfo } from '../mock';

export const About = () => {
  return (
    <section id="about" className="section" style={{ background: 'var(--color-white)' }}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Story</h2>
          <div className="w-24 h-1 bg-gray-900 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              {restaurantInfo.description}
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Founded with a passion for bringing people together over exceptional food, The Garden Kitchen has become a beloved gathering place for families, friends, and food lovers alike.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Every dish is crafted with care, using locally sourced ingredients and time-honored cooking techniques. We're committed to sustainability, quality, and creating memorable dining experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="card flex items-start space-x-4">
              <div className="bg-gray-900 p-3 rounded-lg">
                <Users size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Community First</h3>
                <p className="text-gray-700">We believe in building lasting relationships with our guests and supporting local farmers and producers.</p>
              </div>
            </div>

            <div className="card flex items-start space-x-4">
              <div className="bg-gray-900 p-3 rounded-lg">
                <Heart size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Made with Love</h3>
                <p className="text-gray-700">Every recipe is prepared with passion and attention to detail, ensuring the best possible dining experience.</p>
              </div>
            </div>

            <div className="card flex items-start space-x-4">
              <div className="bg-gray-900 p-3 rounded-lg">
                <Award size={28} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Guaranteed</h3>
                <p className="text-gray-700">We source only the finest ingredients and maintain the highest standards in food preparation and service.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
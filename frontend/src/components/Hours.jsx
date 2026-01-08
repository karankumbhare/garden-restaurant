import React from 'react';
import { Clock } from 'lucide-react';
import { restaurantInfo } from '../mock';

export const Hours = () => {
  return (
    <section id="hours" className="section" style={{ background: 'var(--color-primary)' }}>
      <div className="container mx-auto">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-full mb-4">
              <Clock size={20} />
              <span className="text-sm font-medium">Operating Hours</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">When We're Open</h2>
            <p className="text-lg text-gray-700">
              Visit us during these hours for a memorable dining experience
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-8">
            <div className="space-y-6">
              {restaurantInfo.hours.map((schedule, index) => (
                <div key={index} className="flex justify-between items-center border-b last:border-b-0 pb-6 last:pb-0">
                  <div className="font-semibold text-gray-900 text-lg">{schedule.day}</div>
                  <div className="text-gray-700 text-lg">{schedule.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
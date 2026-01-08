import React, { useState } from 'react';
import { menuCategories } from '../mock';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export const Menu = () => {
  return (
    <section id="menu" className="section" style={{ background: 'var(--color-white)' }}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Menu</h2>
          <div className="w-24 h-1 bg-gray-900 mx-auto mb-4"></div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Explore our carefully curated menu featuring fresh, seasonal ingredients
          </p>
        </div>

        <Tabs defaultValue="1" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-12 bg-gray-100 p-2 rounded-lg">
            {menuCategories.map((category) => (
              <TabsTrigger
                key={category.id}
                value={category.id.toString()}
                className="text-lg font-semibold data-[state=active]:bg-gray-900 data-[state=active]:text-white"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {menuCategories.map((category) => (
            <TabsContent key={category.id} value={category.id.toString()} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {category.items.map((item) => (
                  <div key={item.id} className="card flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                    <div className="text-2xl font-bold text-gray-900 ml-4">
                      ${item.price}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};
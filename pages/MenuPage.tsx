import React, { useState, useEffect } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../constants';
import { Search, ShoppingBag, Flame } from 'lucide-react';
import { motion } from 'framer-motion';

const MenuPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredItems = activeCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-20 md:pt-24 min-h-screen bg-stone-50 pb-24">
      <div className="container mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif font-bold text-coffee-900 mb-2">Our Menu</h1>
          <p className="text-gray-600">Freshly prepared, served with love.</p>
        </div>

        {/* Categories (Horizontal Scroll) */}
        <div className="sticky top-20 z-30 bg-stone-50/95 backdrop-blur py-4 mb-8 -mx-4 px-4 border-b border-gray-200">
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {MENU_CATEGORIES.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-6 py-2 rounded-full font-medium transition-all ${activeCategory === category
                  ? 'bg-coffee-900 text-white shadow-md'
                  : 'bg-white text-coffee-800 border border-coffee-200 hover:bg-coffee-100'
                  }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all group"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {item.bestseller && (
                  <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1 shadow-sm">
                    <Flame size={12} /> BESTSELLER
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-lg text-gray-900 leading-tight">{item.name}</h3>
                  <span className="font-bold text-coffee-700">₹{item.price}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{item.description}</p>
                <button className="w-full py-2.5 rounded-lg border-2 border-coffee-100 text-coffee-800 font-semibold hover:bg-coffee-900 hover:border-coffee-900 hover:text-white transition-all flex items-center justify-center gap-2">
                  <ShoppingBag size={16} /> Add to Order
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p>No items found in this category.</p>
          </div>
        )}

        {/* PDF Download / Drive Link Fallback */}
        <div className="mt-16 text-center bg-coffee-100 rounded-xl p-8">
          <h3 className="text-xl font-bold text-coffee-900 mb-2">Prefer the original menu?</h3>
          <p className="text-coffee-700 mb-6">View our complete catalogue PDF</p>
          <a
            href="#"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-coffee-800 text-white rounded-lg hover:bg-coffee-700 transition-colors"
          >
            View PDF Menu (Google Drive)
          </a>
        </div>

      </div>
    </div>
  );
};

export default MenuPage;
import React from 'react';
import { Star, DollarSign, CheckCircle, Heart } from 'lucide-react';
import { LOCATION } from '../constants';

const Overview: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left: Key Stats */}
          <div className="space-y-8">
            <div className="flex items-start gap-4 p-6 bg-coffee-50 rounded-2xl border border-coffee-100">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
                <Star size={32} fill="currentColor" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-coffee-900">{LOCATION.rating} / 5.0</h3>
                <p className="text-gray-600">Based on {LOCATION.reviewCount}+ satisfied customers</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-coffee-50 rounded-2xl border border-coffee-100">
              <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                <DollarSign size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-coffee-900">{LOCATION.priceRange}</h3>
                <p className="text-gray-600">Average cost per person (approx.)</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
               <span className="px-4 py-2 bg-coffee-100 text-coffee-800 rounded-full text-sm font-medium flex items-center gap-2">
                 <CheckCircle size={16} /> Dine-in
               </span>
               <span className="px-4 py-2 bg-coffee-100 text-coffee-800 rounded-full text-sm font-medium flex items-center gap-2">
                 <CheckCircle size={16} /> Kerbside Pickup
               </span>
               <span className="px-4 py-2 bg-coffee-100 text-coffee-800 rounded-full text-sm font-medium flex items-center gap-2">
                 <CheckCircle size={16} /> No-contact Delivery
               </span>
               <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium flex items-center gap-2 border border-purple-200">
                 <Heart size={16} fill="currentColor" /> LGBTQ+ Friendly
               </span>
            </div>
          </div>

          {/* Right: Intro Image/Text */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-coffee-200 rounded-full opacity-50 z-0"></div>
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Cafe Interior" 
              className="relative z-10 w-full h-[400px] object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg z-20 max-w-xs border border-gray-100">
              <p className="font-serif italic text-coffee-800 text-lg">
                "A perfect spot to unwind with friends or work in peace."
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Overview;
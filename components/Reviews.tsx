import React, { useState } from 'react';
import { Star, User, ThumbsUp } from 'lucide-react';
import { REVIEWS, REVIEW_FILTERS } from '../constants';
import { motion } from 'framer-motion';

const Reviews: React.FC = () => {
  const [filter, setFilter] = useState("All");

  const filteredReviews = filter === "All" 
    ? REVIEWS 
    : REVIEWS.filter(r => r.tags.includes(filter));

  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold text-coffee-900 mb-4">What People Say</h2>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {REVIEW_FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filter === f 
                    ? 'bg-coffee-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Review Cards Grid (Carousel-like feel on mobile via overflow) */}
        <div className="flex overflow-x-auto pb-8 gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 no-scrollbar snap-x snap-mandatory">
           {filteredReviews.length > 0 ? (
             filteredReviews.map((review) => (
               <motion.div 
                 layout
                 key={review.id}
                 className="min-w-[85vw] md:min-w-0 snap-center bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
               >
                 <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-coffee-100 rounded-full flex items-center justify-center text-coffee-700">
                       <User size={20} />
                     </div>
                     <div>
                       <h4 className="font-bold text-gray-900 text-sm">{review.user}</h4>
                       <span className="text-xs text-gray-500">{review.date}</span>
                     </div>
                   </div>
                   <div className="flex bg-yellow-50 px-2 py-1 rounded text-yellow-600 text-xs font-bold items-center gap-1">
                     <span>{review.rating}</span>
                     <Star size={12} fill="currentColor" />
                   </div>
                 </div>
                 
                 <p className="text-gray-700 text-sm mb-4 leading-relaxed line-clamp-3">"{review.comment}"</p>
                 
                 <div className="flex flex-wrap gap-2 mb-4">
                    {review.tags.map(tag => (
                        <span key={tag} className="text-[10px] uppercase tracking-wide px-2 py-1 bg-gray-50 text-gray-500 rounded border border-gray-100">
                            {tag}
                        </span>
                    ))}
                 </div>

                 <div className="border-t border-gray-50 pt-3 flex justify-between items-center text-gray-400 text-xs">
                    <span>Google Review</span>
                    <button className="flex items-center gap-1 hover:text-coffee-600">
                        <ThumbsUp size={14} /> Helpful
                    </button>
                 </div>
               </motion.div>
             ))
           ) : (
             <div className="col-span-3 text-center py-10 text-gray-500">
               No reviews found for this filter.
             </div>
           )}
        </div>

        {/* Highlights Summary */}
        <div className="mt-12 max-w-4xl mx-auto bg-coffee-50 rounded-2xl p-8 grid md:grid-cols-2 gap-8">
            <div>
                <h4 className="font-bold text-green-700 flex items-center gap-2 mb-4">
                    <Star fill="currentColor" size={20} /> High Praise
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> "Awesome ambience" & "Quality time"</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Cooperative and friendly staff</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div> Great spot for birthday celebrations</li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-orange-700 flex items-center gap-2 mb-4">
                    <div className="relative"><Star size={20} /><div className="absolute inset-0 overflow-hidden w-1/2"><Star size={20} fill="currentColor"/></div></div> Areas for Improvement
                </h4>
                <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div> Food salt levels occasionally inconsistent</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-orange-400 rounded-full"></div> Price vs Quantity feedback on select items</li>
                </ul>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
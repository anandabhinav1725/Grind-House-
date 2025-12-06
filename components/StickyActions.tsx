import React from 'react';
import { Calendar, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const StickyActions: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden">
      <div className="flex gap-4">
        <a 
          href="#location"
          className="flex-1 flex items-center justify-center gap-2 bg-coffee-100 text-coffee-900 py-3 rounded-lg font-bold text-sm"
        >
          <Calendar size={18} />
          Reserve Table
        </a>
        <Link 
          to="/menu"
          className="flex-1 flex items-center justify-center gap-2 bg-coffee-900 text-white py-3 rounded-lg font-bold text-sm"
        >
          <ShoppingBag size={18} />
          Order Online
        </Link>
      </div>
    </div>
  );
};

export default StickyActions;
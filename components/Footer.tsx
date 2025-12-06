import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-coffee-950 text-coffee-200 pt-16 pb-24 md:pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-coffee-800 pb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-white">THE GRIND HOUSE</h2>
            <p className="text-sm opacity-80 leading-relaxed">
              Brewing memories and serving happiness in every cup. 
              The premier destination for coffee lovers in Patna.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="w-10 h-10 bg-coffee-900 rounded-full flex items-center justify-center hover:bg-coffee-700 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="w-10 h-10 bg-coffee-900 rounded-full flex items-center justify-center hover:bg-coffee-700 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="w-10 h-10 bg-coffee-900 rounded-full flex items-center justify-center hover:bg-coffee-700 transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-white transition-colors">Full Menu</Link></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#location" className="hover:text-white transition-colors">Locations</a></li>
              <li><Link to="/menu" className="hover:text-white transition-colors">Order Online</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-coffee-500" />
                <span>P C Colony Rd, Kankarbagh, Patna, Bihar 800020</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-coffee-500" />
                <span>095829 80008</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-coffee-500" />
                <span>hello@thegrindhouse.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-center text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} The Grind House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
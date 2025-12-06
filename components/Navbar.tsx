import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  // Check if we are on the home page to adjust initial text color for the dark hero section
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/#about' }, 
    { name: 'Location', path: '/#location' },
    { name: 'Reviews', path: '/#reviews' },
  ];

  // Logic for visual state:
  // 1. Scrolled: Dark Background, Light Text
  // 2. Home (Unscrolled): Transparent Background, Light Text (on dark hero)
  // 3. Other (Unscrolled): Transparent Background, Dark Text (on light page)
  const isLightText = scrolled || isHome;

  const textColorClass = isLightText ? 'text-coffee-50 drop-shadow-sm' : 'text-coffee-950';
  const hoverColorClass = isLightText ? 'hover:text-coffee-200' : 'hover:text-coffee-600';
  const logoContainerClass = isLightText ? 'bg-coffee-50 text-coffee-950' : 'bg-coffee-950 text-coffee-50';
  const buttonClass = isLightText 
    ? 'bg-coffee-50 text-coffee-950 hover:bg-white' 
    : 'bg-coffee-950 text-white hover:bg-coffee-800';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-coffee-950/95 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className={`p-2 rounded-full transition-colors ${logoContainerClass}`}>
            <Coffee size={28} />
          </div>
          <span className={`text-2xl md:text-3xl font-serif font-bold tracking-wide transition-colors ${textColorClass}`}>
            THE GRIND HOUSE
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path}
              className={`font-bold text-lg uppercase tracking-wider transition-colors ${textColorClass} ${hoverColorClass}`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            to="/menu"
            className={`px-7 py-3 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-md ${buttonClass}`}
          >
            Order Online
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className={`md:hidden p-2 transition-colors ${textColorClass}`}
        >
          {isOpen ? <X size={36} /> : <Menu size={36} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-coffee-950 text-coffee-50 border-t border-coffee-800 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path}
                  className="text-2xl font-bold border-b border-coffee-800 pb-3 hover:text-coffee-200 uppercase tracking-wide"
                >
                  {link.name}
                </Link>
              ))}
              <Link 
                to="/menu"
                className="bg-coffee-50 text-coffee-950 py-4 rounded-xl text-center font-bold text-xl mt-2 hover:bg-white shadow-lg"
              >
                Order Online
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
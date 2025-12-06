import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Coffee Shop Ambience"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-coffee-950/90"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-coffee-200 text-xs md:text-base font-bold tracking-[0.2em] uppercase mb-4">
            Welcome to The Grind House
          </h2>
          <h1 className="text-4xl md:text-7xl font-serif font-bold mb-6 leading-tight">
            More Than Just <br />
            <span className="text-coffee-400">Great Coffee</span>
          </h1>
          <p className="text-base md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 font-light px-4">
            Experience the perfect blend of cozy ambience, delicious food, and the finest brews in the heart of Patna.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/menu"
              className="w-full sm:w-auto px-8 py-4 bg-coffee-500 hover:bg-coffee-400 text-white rounded-full font-semibold transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              View Menu
              <ChevronRight size={18} />
            </Link>
            <a
              href="#location"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-full font-semibold transition-all"
            >
              Reserve a Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
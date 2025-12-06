import React from 'react';
import Hero from '../components/Hero';
import Overview from '../components/Overview';
import About from '../components/About';
import Location from '../components/Location';
import Reviews from '../components/Reviews';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <Overview />
      
      {/* Menu Teaser */}
      <section className="py-20 bg-coffee-950 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Discover Our Flavors</h2>
          <p className="max-w-xl mx-auto text-coffee-200 mb-10 text-lg">
            From aromatic cappuccinos to spicy chilli chicken, we have something to satisfy every craving.
          </p>
          <div className="flex justify-center">
             <Link 
               to="/menu" 
               className="inline-flex items-center gap-3 bg-coffee-500 hover:bg-coffee-400 text-white px-8 py-4 rounded-full font-bold text-lg transition-all"
             >
                Explore Full Menu <ArrowRight />
             </Link>
          </div>
        </div>
      </section>

      <About />
      <Location />
      <Reviews />
    </main>
  );
};

export default Home;
import React from 'react';
import { MapPin, Clock, Phone, Navigation } from 'lucide-react';
import { LOCATION, BUSY_TIMES } from '../constants';

const Location: React.FC = () => {
  return (
    <section id="location" className="py-16 bg-coffee-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-coffee-900">Find Us</h2>
          <p className="text-gray-600 mt-2">Come visit us in the heart of Patna</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Info Card */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-coffee-100 h-full">
            <h3 className="text-2xl font-bold mb-6 text-coffee-800">Contact & Hours</h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="text-coffee-600 mt-1 flex-shrink-0" />
                <p className="text-gray-700">{LOCATION.address}</p>
              </div>
              
              <div className="flex items-center gap-4">
                <Phone className="text-coffee-600 flex-shrink-0" />
                <a href={`tel:${LOCATION.phone}`} className="text-coffee-700 font-semibold hover:underline">
                  {LOCATION.phone}
                </a>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="text-coffee-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-green-600 font-bold mb-1">Open Now</p>
                  <p className="text-gray-600 text-sm">Closes 10:30 PM</p>
                  <p className="text-gray-500 text-xs mt-1">Daily 11:00 AM - 10:30 PM</p>
                </div>
              </div>

              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-full mt-4 flex items-center justify-center gap-2 bg-coffee-100 hover:bg-coffee-200 text-coffee-900 py-3 rounded-lg transition-colors font-medium"
              >
                <Navigation size={18} /> Get Directions
              </a>
            </div>

            {/* Busy Times Chart */}
            <div className="mt-8 pt-8 border-t border-gray-100">
                <h4 className="font-semibold text-gray-700 mb-4 text-sm uppercase tracking-wide">Popular Times (Saturday)</h4>
                <div className="flex items-end gap-2 h-24 justify-between px-2">
                    {BUSY_TIMES.map((time, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-1 w-full group relative">
                            <div 
                                className={`w-full rounded-t-sm transition-all duration-500 ${time.percentage > 80 ? 'bg-coffee-600' : 'bg-coffee-300'}`} 
                                style={{ height: `${time.percentage}%` }}
                            ></div>
                            <span className="text-[10px] text-gray-500 font-medium">{time.hour}</span>
                            {/* Tooltip */}
                            <div className="absolute bottom-full mb-2 bg-black text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                                {time.percentage > 70 ? 'Usually Busy' : 'Usually Quiet'}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="lg:col-span-2 h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-lg border border-coffee-100 relative group">
            <iframe 
              src={LOCATION.mapUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Google Maps Location"
              className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-semibold shadow-sm pointer-events-none">
                Using Google Maps Data
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
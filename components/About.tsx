import React from 'react';
import { Users, Coffee, Smile, Clock } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    { icon: <Coffee size={28} />, title: "Premium Ambience", desc: "A cozy aesthetic designed for comfort and quality time." },
    { icon: <Users size={28} />, title: "Cooperative Staff", desc: "Friendly service that makes you feel right at home." },
    { icon: <Smile size={28} />, title: "Reasonable Pricing", desc: "Gourmet flavors without the gourmet price tag." },
    { icon: <Clock size={28} />, title: "Quality Time", desc: "The perfect environment for long conversations." },
  ];

  return (
    <section id="about" className="py-20 bg-coffee-900 text-white relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-coffee-800 rounded-full -mr-32 -mt-32 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-coffee-800 rounded-full -ml-48 -mb-48 opacity-30"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">About The Grind House</h2>
          <div className="w-24 h-1 bg-coffee-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-coffee-800/50 backdrop-blur-sm p-8 rounded-2xl border border-coffee-700 hover:bg-coffee-700/50 transition-colors text-center group">
              <div className="bg-coffee-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform text-coffee-100">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-coffee-200 text-sm leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
            <p className="max-w-3xl mx-auto text-lg text-coffee-100 italic font-serif leading-relaxed">
                "We believe that a coffee shop is more than just a place to grab a drink. It's a sanctuary, a meeting ground, and a second home. At The Grind House, we pour our heart into every cup and every plate, ensuring you leave with a smile."
            </p>
        </div>
      </div>
    </section>
  );
};

export default About;
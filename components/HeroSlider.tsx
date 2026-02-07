
import React, { useState, useEffect } from 'react';
import { HERO_IMAGES } from '../constants';

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-64 sm:h-96 w-full overflow-hidden rounded-[2.5rem] shadow-xl bg-gray-100">
      <div 
        className="flex h-full transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {HERO_IMAGES.map((img, idx) => (
          <div key={idx} className="min-w-full h-full relative">
            <img src={img} alt={`Slide ${idx}`} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-8 sm:p-12">
              <h2 className="text-white text-2xl sm:text-4xl font-bold max-w-2xl leading-tight drop-shadow-lg">
                {idx === 0 && "Booster la communication de votre ministère"}
                {idx === 1 && "Des designs professionnels pour vos cultes"}
                {idx === 2 && "Une présence digitale impactante"}
                {idx === 3 && "Propulsez l'Evangile au-delà des frontières"}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${idx === current ? 'bg-yellow-400 w-8' : 'bg-white/40 w-2 hover:bg-white/60'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;

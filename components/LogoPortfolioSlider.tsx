
import React, { useState, useEffect } from 'react';
import { PORTFOLIO_IMAGES } from '../constants';

const LogoPortfolioSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Each slide has 4 images
  const totalSlides = Math.ceil(PORTFOLIO_IMAGES.length / 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  return (
    <div className="w-full overflow-hidden py-8">
      <div 
        className="flex transition-transform duration-700 ease-in-out" 
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {Array.from({ length: totalSlides }).map((_, slideIdx) => (
          <div key={slideIdx} className="min-w-full grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
            {PORTFOLIO_IMAGES.slice(slideIdx * 4, (slideIdx * 4) + 4).map((img, imgIdx) => (
              <div key={imgIdx} className="aspect-square rounded-2xl overflow-hidden shadow-md border border-gray-100 hover:scale-105 transition-transform">
                <img src={img} alt="Portfolio item" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LogoPortfolioSlider;
